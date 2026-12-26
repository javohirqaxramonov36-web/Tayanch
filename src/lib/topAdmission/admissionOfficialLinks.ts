/** Explicitly verified official entry points. A link does not establish that a call is open. */
export type OfficialAdmissionLink = {
  kind: 'application' | 'university' | 'scholarship' | 'research' | 'source';
  name: string;
  url: string;
};
const LINKS: Record<string, OfficialAdmissionLink[]> = {
  "udst-amiri-scholarship": [
    {
      "kind": "application",
      "name": "UDST",
      "url": "https://apply.udst.edu.qa/"
    },
    {
      "kind": "scholarship",
      "name": "Amiri Scholarship",
      "url": "https://www.udst.edu.qa/amirischolarship"
    },
    {
      "kind": "university",
      "name": "Qabul sanalari",
      "url": "https://www.udst.edu.qa/admissions/how-apply/application-deadlines"
    },
    {
      "kind": "research",
      "name": "Construction Engineering",
      "url": "https://www.udst.edu.qa/academic/our-colleges/college-engineering-and-technology/bachelor-science-construction"
    }
  ],
  "ums-international-priority-scholarship": [
    {
      "kind": "application",
      "name": "IPS",
      "url": "https://isp.ums.ac.id/"
    },
    {
      "kind": "scholarship",
      "name": "IPS",
      "url": "https://isp.ums.ac.id/ums-scholarship"
    },
    {
      "kind": "research",
      "name": "Yoʻriqnoma",
      "url": "https://isp.ums.ac.id/index.php/guideline"
    }
  ],
  "tias-indonesian-aid": [
    {
      "kind": "application",
      "name": "TIAS",
      "url": "https://tias.kemenkeu.go.id/"
    },
    {
      "kind": "scholarship",
      "name": "ITS — TIAS",
      "url": "https://www.its.ac.id/international/experiencing-its/prospective-student/scholarship/the-indonesian-aid-scholarship/"
    },
    {
      "kind": "research",
      "name": "2026 qoʻllanmasi",
      "url": "https://www.its.ac.id/international/wp-content/uploads/sites/66/2026/02/BOOKLET-The-Indonesian-AID-Scholarship-TIAS-2026.pdf"
    }
  ],
  "kuwait-university-cultural-scholarship": [
    {
      "kind": "university",
      "name": "Rasmiy nominatsiya va qabul yoʻli",
      "url": "https://do.ku.edu.kw/howtoapply"
    },
    {
      "kind": "scholarship",
      "name": "Madaniy stipendiya nizomi",
      "url": "https://www.ku.edu.kw/sites/default/files/2024-11/kuw118895.pdf#page=1"
    },
    {
      "kind": "research",
      "name": "Civil Engineering",
      "url": "https://engineering.ku.edu.kw/ce/undergraduates/undergraduate-program"
    }
  ],
  "nazarbayev-university-abay-scholarship": [
    {
      "kind": "application",
      "name": "Nazarbayev University — Uzbekistan",
      "url": "https://apply.nu.edu.kz/international-uzbekistan"
    },
    {
      "kind": "scholarship",
      "name": "Financial aid",
      "url": "https://nu.edu.kz/admissions/how-to-apply/foundation-undergraduate/financial-aid-end-scholarships/"
    },
    {
      "kind": "university",
      "name": "Xalqaro qabul",
      "url": "https://apply.nu.edu.kz/international-students"
    }
  ],
  "ytb-isdb-joint-scholarship": [
    {
      "kind": "application",
      "name": "TBBS",
      "url": "https://tbbs.turkiyeburslari.gov.tr/"
    },
    {
      "kind": "scholarship",
      "name": "2027 rasmiy eʼlon",
      "url": "https://www.turkiyeburslari.gov.tr/announcements/ytb-islamic-development-bank-isdb-joint-scholarship-program-2027-applicaiton-period-128"
    },
    {
      "kind": "research",
      "name": "Mamlakat va daraja jadvali",
      "url": "https://storagetbbsweb.blob.core.windows.net/tbbsweb/Contents/YTB-IsDB-Joint-Scholarship-Program-2027.pdf"
    }
  ],
  "stipendium-hungaricum": [
    {
      "kind": "application",
      "name": "Stipendium Hungaricum",
      "url": "https://apply.stipendiumhungaricum.hu/"
    },
    {
      "kind": "scholarship",
      "name": "Scholarship information",
      "url": "https://stipendiumhungaricum.hu/apply/"
    }
  ],
  "brunei-bdgs": [
    {
      "kind": "application",
      "name": "BDGS",
      "url": "https://apps.katalyst.gov.bn/mfa/BDGS-V3/loginApplicant"
    },
    {
      "kind": "scholarship",
      "name": "Brunei MFA",
      "url": "https://www.mfa.gov.bn/Pages/Scholarship.aspx"
    },
    {
      "kind": "university",
      "name": "UTB Civil Engineering",
      "url": "https://utb.edu.bn/academics/faculty-of-engineering/undergraduate-programmes/civil-engineering-programme-area/bachelor-of-engineering-honours-in-civil-engineering/"
    },
    {
      "kind": "application",
      "name": "UTB (if selected)",
      "url": "https://apply.utb.edu.bn/undergraduate/register.php"
    }
  ],
  "turkiye-burslari": [
    {
      "kind": "application",
      "name": "TBBS",
      "url": "https://tbbs.turkiyeburslari.gov.tr/"
    },
    {
      "kind": "scholarship",
      "name": "Türkiye Scholarships",
      "url": "https://turkiyeburslari.gov.tr/scholarshipsprograms"
    },
    {
      "kind": "research",
      "name": "Scholarship Search",
      "url": "https://turkiyeburslari.gov.tr/ScholarshipSearch"
    },
    {
      "kind": "research",
      "name": "Application steps",
      "url": "https://turkiyeburslari.gov.tr/applysteps"
    },
    {
      "kind": "scholarship",
      "name": "Merit / full-time scholarships",
      "url": "https://www.turkiyeburslari.gov.tr/fulltimeprograms"
    }
  ],
  "kfupm-sat": [
    {
      "kind": "application",
      "name": "KFUPM",
      "url": "https://apply.kfupm.edu.sa/"
    },
    {
      "kind": "university",
      "name": "SAT Track",
      "url": "https://admissions.kfupm.edu.sa/en/important-dates/track-detail/sat-track"
    },
    {
      "kind": "scholarship",
      "name": "Fees and scholarships",
      "url": "https://www.kfupm.edu.sa/study/international-students/fees-and-scholarships"
    }
  ],
  "chinese-government-scholarship": [
    {
      "kind": "application",
      "name": "CSC (route-dependent)",
      "url": "https://studyinchina.csc.edu.cn/#/login"
    },
    {
      "kind": "scholarship",
      "name": "Campus China",
      "url": "https://www.campuschina.org/"
    },
    {
      "kind": "research",
      "name": "CSCA exam",
      "url": "https://csca.cn/"
    }
  ],
  "qatar-university": [
    {
      "kind": "application",
      "name": "Qatar University",
      "url": "https://mybanner.qu.edu.qa/PROD/bwskalog.P_DispLoginNon"
    },
    {
      "kind": "university",
      "name": "Admissions",
      "url": "https://www.qu.edu.qa/en-us/students/admission/apply"
    },
    {
      "kind": "scholarship",
      "name": "Scholarships",
      "url": "https://www.qu.edu.qa/en-us/students/admission/scholarships"
    }
  ],
  "king-saud-external-scholarship": [
    {
      "kind": "application",
      "name": "Study in Saudi",
      "url": "https://studyinsaudi.sa/en"
    },
    {
      "kind": "university",
      "name": "King Saud University",
      "url": "https://dar.ksu.edu.sa/en/overseas"
    },
    {
      "kind": "scholarship",
      "name": "Scholarships and benefits",
      "url": "https://isd.ksu.edu.sa/ar/node/3063"
    },
    {
      "kind": "research",
      "name": "Civil Engineering",
      "url": "https://engineering.ksu.edu.sa/en/civil_engineering_courses_plan"
    }
  ],
  "madinah-external-scholarship": [
    {
      "kind": "application",
      "name": "Study in Saudi",
      "url": "https://studyinsaudi.sa/en"
    },
    {
      "kind": "university",
      "name": "Islamic University of Madinah",
      "url": "https://iu.edu.sa/%D8%A7%D9%84%D9%85%D9%88%D9%87%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%B7%D9%84%D9%88%D8%A8%D8%A9-%D9%84%D9%84%D8%B7%D9%84%D8%A7%D8%A8-%D8%A7%D9%84%D8%AF%D9%88%D9%84%D9%8A%D9%8A%D9%86-0"
    },
    {
      "kind": "scholarship",
      "name": "2026/27 undergraduate guide",
      "url": "https://iu.edu.sa/media/%D8%B9%D9%85%D8%A7%D8%AF%D8%A9%20%D8%A7%D9%84%D9%82%D8%A8%D9%88%D9%84%20%D9%88%D8%A7%D9%84%D8%AA%D8%B3%D8%AC%D9%8A%D9%84/Undergraduate%20Admission%20Guide%20-%201448.pdf"
    },
    {
      "kind": "research",
      "name": "Civil Engineering",
      "url": "https://iu.edu.sa/faculty-of-engineering/civil-engineering-program"
    }
  ],
  "jouf-external-scholarship": [
    {
      "kind": "application",
      "name": "Study in Saudi",
      "url": "https://studyinsaudi.sa/en"
    },
    {
      "kind": "university",
      "name": "Jouf University",
      "url": "https://ju.edu.sa/en/international-students-guide"
    },
    {
      "kind": "scholarship",
      "name": "Scientific Engineering Track",
      "url": "https://studyinsaudi.sa/en/Programs/Details/ca403d9d-73b3-4b8d-9c9e-14b206db0c26"
    },
    {
      "kind": "research",
      "name": "Engineering programs",
      "url": "https://ju.edu.sa/en/engineering-college-program"
    }
  ],
  "taibah-external-scholarship": [
    {
      "kind": "application",
      "name": "Study in Saudi",
      "url": "https://studyinsaudi.sa/en"
    },
    {
      "kind": "university",
      "name": "Taibah University",
      "url": "https://www.taibahu.edu.sa/en/admission-and-study/admission/international-student-admissions"
    },
    {
      "kind": "scholarship",
      "name": "Scholarship guides",
      "url": "https://www.taibahu.edu.sa/en/administration-of-international-students/guides-and-forms"
    },
    {
      "kind": "research",
      "name": "Civil Engineering",
      "url": "https://www.taibahu.edu.sa/en/admission-and-study/programs/civil-engineering"
    },
    {
      "kind": "research",
      "name": "Earlier award benefits (2023)",
      "url": "https://www.taibahu.edu.sa/media-center/announcements/4495"
    }
  ],
  "study-in-saudi": [
    {
      "kind": "application",
      "name": "Study in Saudi",
      "url": "https://studyinsaudi.sa/en"
    },
    {
      "kind": "scholarship",
      "name": "Saudi Ministry of Education",
      "url": "https://www.moe.gov.sa/en/education/admission-and-registration/publicuniversitiesscholarships"
    },
    {
      "kind": "research",
      "name": "Programs",
      "url": "https://studyinsaudi.sa/en/Programs"
    }
  ],
  "amherst-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "Common App (first-year)",
      "url": "https://apply.commonapp.org/Login"
    },
    {
      "kind": "university",
      "name": "Amherst College",
      "url": "https://www.amherst.edu/admission/apply"
    }
  ],
  "berea-xalqaro-stipendiya": [
    {
      "kind": "application",
      "name": "Berea College",
      "url": "https://admissions.berea.edu/apply/"
    },
    {
      "kind": "university",
      "name": "International applicants",
      "url": "https://www.berea.edu/admissions/admission-information/apply/checklist-items/international-faqs"
    }
  ],
  "dartmouth-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "Common App (first-year)",
      "url": "https://apply.commonapp.org/Login"
    },
    {
      "kind": "university",
      "name": "Dartmouth College",
      "url": "https://admissions.dartmouth.edu/apply-dartmouth"
    }
  ],
  "harvard-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "Common App (first-year)",
      "url": "https://apply.commonapp.org/Login"
    },
    {
      "kind": "university",
      "name": "Harvard College",
      "url": "https://college.harvard.edu/admissions/apply"
    }
  ],
  "mit-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "MIT",
      "url": "https://apply.mitadmissions.org/portal/apply"
    },
    {
      "kind": "university",
      "name": "MIT Admissions",
      "url": "https://mitadmissions.org/apply/"
    }
  ],
  "princeton-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "Common App (first-year)",
      "url": "https://apply.commonapp.org/Login"
    },
    {
      "kind": "university",
      "name": "Princeton admissions checklist",
      "url": "https://admission.princeton.edu/apply/application-checklist"
    },
    {
      "kind": "scholarship",
      "name": "Need-based aid",
      "url": "https://admission.princeton.edu/cost-aid"
    },
    {
      "kind": "application",
      "name": "PFAA (financial aid)",
      "url": "https://finaidapp.princeton.edu/"
    },
    {
      "kind": "research",
      "name": "Civil Engineering ABET",
      "url": "https://cee.princeton.edu/undergraduate/goals-and-outcomes"
    },
    {
      "kind": "research",
      "name": "First-year vs transfer",
      "url": "https://admission.princeton.edu/transfer-students"
    }
  ],
  "yale-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "Common App (first-year)",
      "url": "https://apply.commonapp.org/Login"
    },
    {
      "kind": "university",
      "name": "Yale University",
      "url": "https://admissions.yale.edu/apply"
    }
  ],
  "grinnell-moliyaviy-yordam": [
    {
      "kind": "application",
      "name": "Common App (first-year)",
      "url": "https://apply.commonapp.org/Login"
    },
    {
      "kind": "university",
      "name": "Grinnell College",
      "url": "https://www.grinnell.edu/admission/apply"
    }
  ],
  "mext": [
    {
      "kind": "research",
      "name": "Embassy route · 2027 forms",
      "url": "https://www.studyinjapan.go.jp/en/smap-stopj-applications-undergraduate.html"
    }
  ],
  "kaist-stipendiya": [
    {
      "kind": "application",
      "name": "KAIST",
      "url": "https://univapply.kaist.ac.kr/"
    },
    {
      "kind": "university",
      "name": "KAIST international undergraduate",
      "url": "https://admission.kaist.ac.kr/intl-undergraduate"
    },
    {
      "kind": "research",
      "name": "Application timeline",
      "url": "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline"
    }
  ],
  "postech-xalqaro-stipendiya": [
    {
      "kind": "university",
      "name": "POSTECH international admissions",
      "url": "https://adm-iu.postech.ac.kr/user/admission/guide/international.do"
    }
  ],
  "maeci": [
    {
      "kind": "application",
      "name": "Study in Italy",
      "url": "https://studyinitaly.esteri.it/"
    },
    {
      "kind": "research",
      "name": "Grant FAQ",
      "url": "https://studyinitaly.esteri.it/Static/FAQ"
    }
  ],
  "banach-nawa": [
    {
      "kind": "application",
      "name": "NAWA",
      "url": "https://programs.nawa.gov.pl/login"
    },
    {
      "kind": "scholarship",
      "name": "Banach programme requirements",
      "url": "https://nawa.gov.pl/en/students/foreign-students/the-banach-scholarship-programme/information-for-applicants"
    }
  ],
  "umy-international-scholarship": [
    {
      "kind": "application",
      "name": "UMY International Admissions",
      "url": "https://intadmissions.umy.ac.id/foreign-student/fulltime/available"
    },
    {
      "kind": "university",
      "name": "UMY admissions timeline",
      "url": "https://internationaladmissions.umy.ac.id/"
    },
    {
      "kind": "scholarship",
      "name": "Scholarship information",
      "url": "https://internationaladmissions.umy.ac.id/scholarship-information/"
    },
    {
      "kind": "research",
      "name": "IUPCE and fees",
      "url": "https://internationaladmissions.umy.ac.id/tuition-fee/"
    },
    {
      "kind": "research",
      "name": "Entry requirements",
      "url": "https://internationaladmissions.umy.ac.id/entry-requirements-2025/"
    }
  ],
  "heydar-aliyev-international-education-grant": [
    {
      "kind": "application",
      "name": "SIACAS (after nomination)",
      "url": "https://portal.edu.az"
    },
    {
      "kind": "scholarship",
      "name": "Heydar Aliyev grant",
      "url": "https://studyinazerbaijan.edu.az/financial-support"
    },
    {
      "kind": "university",
      "name": "AzUAC 2026/27 programs",
      "url": "https://azmiu.edu.az/en/pages/526"
    },
    {
      "kind": "research",
      "name": "2026/27 nomination guide",
      "url": "https://studyinazerbaijan.edu.az/H.Aliyev_IEG_CALL_18.04.pdf"
    }
  ],
  "kmutt-kisp": [
    {
      "kind": "application",
      "name": "KMUTT regular admission",
      "url": "https://join.kmutt.ac.th/en"
    },
    {
      "kind": "university",
      "name": "Civil Engineering",
      "url": "https://iadmission.kmutt.ac.th/programs/bachelor/1498101797956"
    },
    {
      "kind": "scholarship",
      "name": "KISP",
      "url": "https://www.kmutt.ac.th/sfa/scholarships/kmutt-international-scholarship-program-kisp/?lang=en"
    },
    {
      "kind": "research",
      "name": "Entry requirements",
      "url": "https://iadmission.kmutt.ac.th/apply/international-student/undergraduate-level/entry-requirement"
    },
    {
      "kind": "research",
      "name": "2024 KISP regulations",
      "url": "https://www.kmutt.ac.th/sfa/wp-content/uploads/sites/8/2024/10/Announcement-KISP-Scholarship-2567-2.pdf"
    }
  ]
};
const ALIASES: Record<string,string> = {
  "udst": "udst-amiri-scholarship",
  "universitas-muhammadiyah-surakarta": "ums-international-priority-scholarship",
  "institut-teknologi-sepuluh-nopember": "tias-indonesian-aid",
  "kuwait-university": "kuwait-university-cultural-scholarship",
  "nazarbayev-university": "nazarbayev-university-abay-scholarship",
  "king-saud-university": "king-saud-external-scholarship",
  "islamic-university-of-madinah": "madinah-external-scholarship",
  "jouf-university": "jouf-external-scholarship",
  "taibah-university": "taibah-external-scholarship",
  "kfupm": "kfupm-sat",
  "amherst-college": "amherst-moliyaviy-yordam",
  "berea-college": "berea-xalqaro-stipendiya",
  "dartmouth-college": "dartmouth-moliyaviy-yordam",
  "harvard-university": "harvard-moliyaviy-yordam",
  "mit": "mit-moliyaviy-yordam",
  "princeton-university": "princeton-moliyaviy-yordam",
  "yale-university": "yale-moliyaviy-yordam",
  "grinnell-college": "grinnell-moliyaviy-yordam",
  "kaist": "kaist-stipendiya",
  "postech": "postech-xalqaro-stipendiya",
  "universitas-muhammadiyah-yogyakarta": "umy-international-scholarship",
  "azerbaijan-university-architecture-construction": "heydar-aliyev-international-education-grant",
  "kmutt": "kmutt-kisp"
};
export function safeOfficialUrl(raw: string): string {
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : '';
  } catch { return ''; }
}
export function officialAdmissionLinks(id: string, officialInfoUrl = '', extras: {nom: string; url: string}[] = []): OfficialAdmissionLink[] {
  const key = Object.hasOwn(ALIASES,id) ? ALIASES[id] : id;
  const known = Object.hasOwn(LINKS,key) ? LINKS[key] : [];
  const items: OfficialAdmissionLink[] = [...known, {kind:'source',name:'',url:officialInfoUrl}, ...extras.map(x => ({kind:'source' as const,name:x.nom,url:x.url}))];
  const seen = new Set<string>();
  return items.flatMap(item => {
    const url = safeOfficialUrl(item.url);
    if (!url || seen.has(url)) return [];
    seen.add(url);
    return [{...item,url}];
  });
}
const labels = {
  uz: {application:'Ariza portali', university:'Universitet / qabul', scholarship:'Grant ma’lumoti', research:'Dastur / qo‘llanma', source:'Rasmiy manba'},
  en: {application:'Application portal', university:'University / admissions', scholarship:'Scholarship information', research:'Program / guide', source:'Official source'},
};
export function officialLinkLabel(link: OfficialAdmissionLink, lang: 'uz' | 'en' = 'uz'): string {
  return labels[lang][link.kind] + (link.name ? ' · ' + link.name : '');
}
