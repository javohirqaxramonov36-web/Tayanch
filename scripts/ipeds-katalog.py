"""NCES IPEDS HD2024 directory -> public, source-labelled catalogue snapshot.
No secret, no private data and no changes to Tayanch's verified admission facts.
"""
import argparse
import csv
import datetime
import io
import json
import pathlib
import re
import urllib.parse
import urllib.request
import zipfile

SOURCE = "https://nces.ed.gov/ipeds/datacenter/data/HD2024.zip"
DOCUMENTATION = "https://nces.ed.gov/ipeds/datacenter/DataFiles.aspx?gotoReportId=7&year=2024"
MAX_ZIP = 10 * 1024 * 1024
MAX_CSV = 40 * 1024 * 1024


def safe_url(value):
    value = (value or "").strip()
    if not value or any(c.isspace() for c in value):
        return None
    if not re.match(r"^[a-zA-Z][a-zA-Z0-9+.-]*:", value):
        value = "https://" + value
    try:
        u = urllib.parse.urlsplit(value)
        if (u.scheme not in ("http", "https") or not u.hostname
                or "." not in u.hostname or u.username or u.password
                or not re.fullmatch(r"[a-zA-Z0-9.-]+", u.hostname)
                or u.hostname.endswith((".localhost", ".local", ".internal"))
                or re.fullmatch(r"[0-9.]+", u.hostname)):
            return None
        return value
    except ValueError:
        return None


def parse(data):
    if len(data) > MAX_ZIP:
        raise ValueError("IPEDS ZIP exceeds limit")
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        files = [f for f in z.infolist() if pathlib.PurePosixPath(f.filename).name.lower() == "hd2024.csv"]
        if len(files) != 1 or files[0].file_size > MAX_CSV:
            raise ValueError("Expected one HD2024.csv within size limit")
        content = z.read(files[0])
    try:
        text = content.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = content.decode("cp1252")
    reader = csv.DictReader(io.StringIO(text))
    required = {"UNITID", "INSTNM", "CITY", "STABBR", "WEBADDR", "APPLURL"}
    if not required.issubset(reader.fieldnames or []):
        raise ValueError("Required IPEDS directory columns missing")
    records = {}
    for row in reader:
        uid = row["UNITID"].strip()
        if not re.fullmatch(r"\d{6,8}", uid) or not row["INSTNM"].strip():
            continue
        site, apply = safe_url(row["WEBADDR"]), safe_url(row["APPLURL"])
        if not (site or apply):
            continue
        if uid in records:
            raise ValueError("Duplicate UNITID")
        records[uid] = dict(id=uid, nom=row["INSTNM"].strip(), shahar=row["CITY"].strip(),
                            shtat=row["STABBR"].strip(), sayt=site, ariza=apply)
    if not records:
        raise ValueError("Empty IPEDS directory")
    return sorted(records.values(), key=lambda r: (r["nom"].casefold(), r["id"]))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--input", type=pathlib.Path, help="Locally downloaded official HD2024 ZIP")
    parser.add_argument("--output", type=pathlib.Path, default=pathlib.Path("public/data/ipeds-directory.json"))
    args = parser.parse_args()
    if args.input:
        with args.input.open("rb") as f:
            data = f.read(MAX_ZIP + 1)
    else:
        with urllib.request.urlopen(SOURCE, timeout=60) as response:
            if urllib.parse.urlsplit(response.url).hostname != "nces.ed.gov":
                raise ValueError("Unexpected redirect")
            data = response.read(MAX_ZIP + 1)
    records = parse(data)
    # Do not publish implausibly small/truncated archives.
    if len(records) < 1000:
        raise ValueError("Unexpectedly small real directory")
    snapshot = dict(manba=SOURCE, hujjatlar=DOCUMENTATION, yil=2024,
                    yuklangan_sana=datetime.date.today().isoformat(), universitetlar=records)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    temporary = args.output.with_suffix(".tmp")
    temporary.write_text(json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    temporary.replace(args.output)
    print(f"IPEDS: {len(records)} records, {sum(bool(r['ariza']) for r in records)} application URLs; {args.output}")


if __name__ == "__main__":
    main()
