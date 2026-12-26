import importlib.util
import pathlib
import io
import unittest
import zipfile

spec = importlib.util.spec_from_file_location("ipeds", pathlib.Path(__file__).with_name("ipeds-katalog.py"))
ipeds = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ipeds)

def archive(csv):
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w") as z:
        z.writestr("hd2024.csv", csv)
    return data.getvalue()

HEADER = "UNITID,INSTNM,CITY,STABBR,WEBADDR,APPLURL\n"

class TestDirectory(unittest.TestCase):
    def test_valid(self):
        result = ipeds.parse(archive(HEADER + '123456,"Sample, University",Town,NY,example.edu,https://example.edu/apply\n'))
        self.assertEqual(result[0]["nom"], "Sample, University")
        self.assertEqual(result[0]["sayt"], "https://example.edu")
        self.assertEqual(result[0]["ariza"], "https://example.edu/apply")
    def test_unsafe(self):
        for url in ["javascript:alert(1)", "https://user:pass@example.edu", "https://127.0.0.1", "file:///tmp/x", "https://localhost", "https://abc.local"]:
            self.assertIsNone(ipeds.safe_url(url))
    def test_columns(self):
        with self.assertRaises(ValueError):
            ipeds.parse(archive("UNITID,INSTNM\n123456,Sample\n"))
    def test_duplicate(self):
        row = "123456,Sample,Town,NY,example.edu,\n"
        with self.assertRaises(ValueError):
            ipeds.parse(archive(HEADER + row + row))

if __name__ == "__main__":
    unittest.main()
