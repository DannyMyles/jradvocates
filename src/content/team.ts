import type { Block } from "./types";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  credentials: string;
  /** Portrait. When missing, a monogram is shown until a photo is supplied. */
  image?: string;
  /** Header photo on the profile page (falls back to a neutral firm image). */
  profileImage?: string;
  /** Headline experience, shown on profile headers and team cards (e.g. "20+ years of experience"). */
  experience?: string;
  /** Academic qualifications, shown on the profile page. */
  qualifications?: { title: string; detail?: string }[];
  /** Awards and recognitions, shown on the profile page. */
  awards?: { year: string; text: string }[];
  /** Direct contact details, shown on the profile page when present. */
  phone?: string;
  email?: string;
  linkedin: string | null;
  /** Optional one-sentence summary shown as the lead; the full `bio` then sits behind "Read full biography". */
  summary?: string;
  bio: Block[];
  highlights: string[];
  timeline: { year: string; text: string }[];
  /** Practice-area slugs. */
  focus: string[];
};

/** Whole years since a start year, so experience figures move on by themselves each January. */
export function yearsSince(start: number, now = new Date()): number {
  return now.getFullYear() - start;
}

/** "18+ years of legal work experience", counted from the year the person started. */
function experience(start: number, label = "years of experience"): string {
  return `${yearsSince(start)}+ ${label}`;
}

/** Career start years behind the experience figures (as at 2026: Josephine 18, Geoffrey 20, Salome 16, Joan 6). */
const STARTED = { josephine: 2008, geoffrey: 2006, salome: 2010, joan: 2020 } as const;

export const team: TeamMember[] = [
  {
    "slug": "josephine-l-m-righa",
    "name": "Josephine L. M. Righa",
    "summary": "Leads the firm’s corporate and commercial practice, and is a certified professional trainer in legal audits and compliance, corporate governance, public-private partnerships and contract management.",
    "role": "Managing Partner",
    "credentials": "CPM (MTI), LL.B, Dip. KSL",
    "image": "/images/team/josephine-righa.jpg",
    "profileImage": "/images/hero/josephine-at-desk.jpg",
    "linkedin": "https://www.linkedin.com/in/josephine-righa-88511125/",
    "bio": [
      {
        "type": "p",
        "text": `Ms. Righa has over ${yearsSince(STARTED.josephine)} years of legal work experience, having graduated in the year 2008 with a Bachelors of Laws Degree from the Catholic University of Eastern Africa. She thereafter worked for Coca-Cola Central East & West Africa Limited as a Legal Assistant for the years 2009 to 2010.`
      },
      {
        "type": "p",
        "text": "In the year 2011, Ms. Righa pursued her Bar studies and now holds a Post-Graduate Diploma in Law from Kenya School of Law. She did her pupillage with the firm of Igeria and Ngugi Advocates and was promoted to Associate position upon her admission to the Bar in the year 2012. In the year 2014, she was promoted as a Senior Associate and the head of the Corporate and Commercial Practice of the firm, a position she held until July 2019."
      },
      {
        "type": "p",
        "text": "In 2019, she founded JR Advocates, where she is the Managing Partner. In 2026, she joined Jaguar Petroleum Limited as COO, doubling up as Head of Legal of the JPL Group structure."
      },
      {
        "type": "p",
        "text": "In addition she is a notary public, commissioner for oaths, a registered Patent Agent of the Kenya Intellectual Property Institute and is currently pursuing a Certified Public Secretaries (CPS) certification."
      },
      {
        "type": "p",
        "text": "She is a certified professional trainer in Legal Audits and Compliance, Corporate Governance, Private Public Partnerships and Contract Management & Administration (specifically trained on Contract Negotiation, Contract Drafting and review, Changes and Variations in Contracts, Dispute Avoidance & Resolution and Contract Administration Overview)."
      },
      {
        "type": "p",
        "text": "Ms. Righa is keen on corporate governance issues and having been professionally trained by the Centre for Corporate Governance (CCG) Kenya and the Institute of Directors (IOD), Kenya, she now is an Associate Member of IOD-Kenya."
      },
      {
        "type": "p",
        "text": "Ms. Righa is further a certified professional mediator having been professionally trained by Mediation Training Institute (I) East Africa to mediate disputes in a variety of spheres including but not limited to commercial, workplace, community and family disputes."
      }
    ],
    "highlights": [
      "CPM (MTI)",
      "LL.B",
      "Dip. KSL",
      "Notary Public",
      "Commissioner for Oaths",
      "Registered Patent Agent (KIPI)",
      "Certified Professional Mediator (MTI East Africa)",
      "Associate Member, IOD-Kenya"
    ],
    "timeline": [
      {
        "year": "2019 – To date",
        "text": "Founder and Managing Partner, JR Advocates"
      },
      {
        "year": "2026 – To date",
        "text": "COO / Head of Legal, Jaguar Petroleum Limited"
      },
      {
        "year": "2014 – 2019",
        "text": "Senior Associate and Head of Corporate and Commercial Practice, Igeria & Ngugi Advocates"
      },
      {
        "year": "2012 – 2014",
        "text": "Associate, Igeria & Ngugi Advocates"
      },
      {
        "year": "2009 – 2010",
        "text": "Legal Assistant, Coca-Cola Central East & West Africa Limited"
      }
    ],
    "focus": [],
    "experience": experience(STARTED.josephine, "years of legal work experience"),
    "awards": [
      {
        "year": "2023",
        "text": "2nd Runner-Up, Commercial Practitioner of the Year, Nairobi Legal Awards"
      },
      {
        "year": "2023",
        "text": "Recognised among the Top 100 Commercial Lawyers in Kenya, The Lawyer Africa"
      }
    ]
  },
  {
    "slug": "joan-musyoka",
    "name": "Joan Musyoka",
    "role": "Senior Associate",
    "credentials": "LL.B (Hons), Dip. KSL",
    "image": "/images/team/joan-musyoka.jpg",
    "profileImage": "/images/team/joan-musyoka.jpg",
    "phone": "+254 704 121708",
    "email": "jmusyoka@jradvocates.com",
    "linkedin": null,
    "bio": [
      {
        "type": "p",
        "text": "Joan Musyoka is an Advocate of the High Court of Kenya whose practice focuses on commercial and corporate law, intellectual property and legal advisory. She holds a Bachelor of Laws (LL.B.) degree from Kenyatta University, where she graduated in 2023 with Second Class Honours (Upper Division). She subsequently completed her Advocates Training Programme at the Kenya School of Law, graduating with Distinction."
      },
      {
        "type": "p",
        "text": "Joan advises individual and corporate clients on a range of legal matters, including business establishment and structuring, commercial transactions, contract drafting and review, regulatory compliance, corporate governance and intellectual property protection. She works closely with clients to understand their business objectives, identify potential legal risks and provide practical legal solutions that support their operations and commercial interests."
      },
      {
        "type": "p",
        "text": "Her professional experience spans The Office of the Director of Public Prosecutions (ODPP) and the Judiciary, as well as pupillage at the Parliament of Kenya. This exposure has equipped her with a broad understanding of the Kenyan legal system, the administration of justice and legislative processes, which informs her approach to legal research, analysis and advisory work."
      },
      {
        "type": "p",
        "text": "Ms. Musyoka brings diligence, sound legal reasoning and attention to detail to her work. She believes that effective legal representation goes beyond interpreting the law; it requires understanding the client’s objectives, anticipating challenges and providing timely, commercially sound advice. She is committed to delivering legal services with professionalism, integrity and a clear appreciation of the trust clients place in their legal counsel."
      }
    ],
    "highlights": [
      "LL.B (Hons), Kenyatta University",
      "Dip. KSL (Distinction)",
      "Advocate of the High Court of Kenya"
    ],
    "timeline": [],
    "focus": [],
    "experience": experience(STARTED.joan)
  },
  {
    "slug": "geoffrey-gitau",
    "name": "CPA Geoffrey Gitau",
    "role": "Financial and Tax Consultant",
    "credentials": "CPA",
    "image": "/images/team/geoffrey-gitau.jpg",
    "profileImage": "/images/team/geoffrey-gitau.jpg",
    "linkedin": "https://www.linkedin.com/in/cpa-geoffrey-gitau-35a06426/",
    "bio": [
      {
        "type": "p",
        "text": "JR Advocates specializes mainly in corporate and commercial transactions that require the expertise of a qualified finance, tax law, planning and compliance consultant and adviser."
      },
      {
        "type": "p",
        "text": "CPA Gitau, also the Founder and Managing Partner of Geoffrey Gitau & Co. Certified Public Accountants, serves our clients – corporates and individuals alike – and gives unmatched tax law, planning and compliance advisory services by staying current on new tax law and positioning taxpayers for short and long term tax optimization."
      },
      {
        "type": "p",
        "text": "He works closely with JR Advocates and its clients throughout the year to ensure client tax liability is minimized."
      },
      {
        "type": "p",
        "text": `CPA Gitau, has over ${yearsSince(STARTED.geoffrey)} years’ wealth of experience in Accounting, Auditing, Tax Advisory and Finance and can efficiently explain tax laws and strategies in a way that is accessible and easy for JR Advocates clients to understand.`
      },
      {
        "type": "p",
        "text": "He has served clients in a wide range of sectors and has been able to conducting research on tax laws, advise clients on any changes in tax law, strategizing with clients to minimize tax liability, communicating with clients to explain tax issues, taxation in estate planning and further keeping all clients compliant with their tax obligations."
      }
    ],
    "highlights": [],
    "timeline": [],
    "focus": [
      "banking-and-finance",
      "investments-law"
    ],
    "experience": experience(STARTED.geoffrey)
  },
  {
    "slug": "salome-n-kariuki-relationship-manager",
    "name": "Salome N. Kariuki",
    "role": "Relationship Manager",
    "credentials": "",
    "image": "/images/team/salome-kariuki.jpg",
    "profileImage": "/images/team/salome-kariuki.jpg",
    "linkedin": "https://www.linkedin.com/in/salome-njoki-kariuki-3903421a5/",
    "bio": [
      {
        "type": "p",
        "text": `Ms. Kariuki is a personable and astute relationship manager with over ${yearsSince(STARTED.salome)} years’ experience working in busy legal environments. The highly organized professional has excelled in providing unparalleled support to cross-functional teams with the aim to increase customer satisfaction through process improvements.`
      },
      {
        "type": "p",
        "text": "She holds a Diploma in Business Management from Kenya Institute of Management (KIM) and a Degree in International Relations from the Kenya Methodist University (KeMU)."
      },
      {
        "type": "p",
        "text": "To keep up with the growing demand for different competences in the work environment, Ms. Kariuki has undertaken professional courses such as Effective PA & Office Administrator Course by Training & Consulting Associates Ltd (TCA) Customer Care Course by Eastern Africa Career & Technical Institute (EACATI), Presentation Skills Course by Soft Skills Limited and Personal Assistant for Law Firms Course by Distribution Management Systems; Business Consultants Trainers Limited (DMS)."
      },
      {
        "type": "p",
        "text": "From the year 2011 to 2020, she worked for the Firm of Igeria & Ngugi Advocates as a receptionist and office administrator. She had previously worked as an assistant administrator at the Firm of Mohammed Kinyanjui Advocates. The two positions held for over 14 years allowed her to amass unmatchable experience in business operations management."
      },
      {
        "type": "p",
        "text": "At JRA, Ms. Kariuki is charged with Client Relationship Management; Business Development; Human Resource Management; Supplier and Service Provider Management among others."
      },
      {
        "type": "p",
        "text": "Key Competenc ies: Customer Relationship Management (CRM), Project Management, Facility Management (FM), Operations Management, Office Administration, Leadership, Entrepreneurship and Conflict Management"
      }
    ],
    "highlights": [],
    "timeline": [],
    "focus": [],
    "experience": experience(STARTED.salome)
  }
];

export function getTeamMember(slug: string) {
  return team.find((t) => t.slug === slug);
}
