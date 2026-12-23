/** Explicitly verified official entry points. A link does not establish that a call is open. */
export type OfficialAdmissionLink = {
  kind: 'application' | 'university' | 'scholarship' | 'research' | 'source';
  name: string;
  url: string;
};
const LINKS: Record<string, OfficialAdmissionLink[]> = {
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
  ]
};
const ALIASES: Record<string,string> = {
  "king-saud-university": "king-saud-external-scholarship",
  "islamic-university-of-madinah": "madinah-external-scholarship",
  "jouf-university": "jouf-external-scholarship",
  "taibah-university": "taibah-external-scholarship",
  "kfupm": "kfupm-sat"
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
