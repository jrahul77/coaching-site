import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Coaching";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "coaching",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8002",
  frontendPort: 3002,
  navShowcaseLabel: "Courses & Batches",
  theme: {
    "heroBg": "from-[#FFFDF5] via-[#FFFDF5] to-[#FEF9C3]",
    "accentBg": "bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#111111]",
    "accentText": "text-[#2563EB]",
    "accentSoft": "bg-[#FACC15] text-[#111111] border-[#111111]",
    "badgeDark": "bg-[#FACC15] text-[#111111] border-[#111111]",
    "surfaceTint": "bg-[#FFFDF5]",
    "primaryHex": "#2563EB",
    "accentHex": "#FACC15"
  },
  inquiryTypes: [
  {
    "value": "demo_class",
    "label": "Book a Free Trial Session"
  },
  {
    "value": "admission_enquiry",
    "label": "Program Admissions & Tuition Inquiry"
  },
  {
    "value": "scholarship_test",
    "label": "Merit Scholarship & Diagnostic Exam"
  },
  {
    "value": "counselling",
    "label": "1-on-1 Academic Advising"
  },
  {
    "value": "general",
    "label": "General Academy Inquiry"
  }
],
  extraFields: [
  {
    "key": "course_interest",
    "label": "Program / Exam of Interest",
    "placeholder": "e.g., SAT / ACT / MCAT / LSAT / Full-Stack AI"
  },
  {
    "key": "preferred_mode",
    "label": "Preferred Study Mode",
    "placeholder": "In-Person / Hybrid / Live Online"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Free Advising & Diagnostic",
    "desc": "Meet an academic mentor, take a baseline diagnostic, and attend a live trial session."
  },
  {
    "step": "02",
    "title": "Cohort & LMS Enrollment",
    "desc": "Select your convenient morning, evening, or weekend cohort with flexible monthly installments."
  },
  {
    "step": "03",
    "title": "Weekly Practice Tests & Coaching",
    "desc": "Benchmark score gains through timed digital mock exams, analytics dashboards, and 1-on-1 office hours."
  },
  {
    "step": "04",
    "title": "Top-20 Admits & Career Outcomes",
    "desc": "Unlock admissions essay reviews, technical mock interviews, and verified digital completion credentials."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "US Test Prep, Academic Mentorship & Career Academy ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "Fall & Spring 2026 Cohorts Open \u2014 Book a Free Live Trial Class & Diagnostic Scholarship Assessment!",
  "announcement_active": true,
  "hero_badge": "Multi-Campus US Academy \u2022 Real-Time Cohort & LMS ERP",
  "hero_title": "Achieve 99th-Percentile Scores & High-Growth Careers with Structured Mentorship",
  "hero_subtitle": `Explore live SAT, ACT, MCAT, GMAT, and tech career prep programs, upcoming classroom and hybrid cohorts, verified career outcomes, and 1-on-1 advising \u2014 connected directly to our ${BRAND_LOGO_TEXT} Academy ERP.`,
  "hero_cta_text": "Book Free Trial Class",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Browse Live Programs",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Students Mentored",
      "value": "18,500",
      "suffix": "+"
    },
    {
      "label": "Target Score & Placement Rate",
      "value": "94",
      "suffix": "%"
    },
    {
      "label": "US Learning Centers",
      "value": "12",
      "suffix": ""
    },
    {
      "label": "Ivy & Industry Mentors",
      "value": "140",
      "suffix": "+"
    }
  ],
  "features_section_title": "Why High Achievers Choose Our Academy",
  "features_section_subtitle": "Every classroom, mentor, practice exam, and tuition installment runs seamlessly on our academy ERP.",
  "features_json": [
    {
      "title": "Structured Curricula & Syllabi",
      "description": "Exam-aligned SAT, ACT, MCAT, LSAT, and tech curricula with transparent durations and USD tuition plans.",
      "icon": "book-open",
      "badge": "Curriculum"
    },
    {
      "title": "In-Person & Hybrid Cohorts",
      "description": "Morning, evening, and weekend cohorts across Boston, Austin, and live online with real-time seat tracking.",
      "icon": "users",
      "badge": "Flexible"
    },
    {
      "title": "Interactive Trial Sessions",
      "description": "Experience instructor rigor firsthand through scheduled live online and on-campus trial sessions.",
      "icon": "presentation",
      "badge": "Try Free"
    },
    {
      "title": "Weekly Digital Mock Exams",
      "description": "Adaptive computer-based tests, percentile score projections, and topic-wise analytics inside our LMS.",
      "icon": "award",
      "badge": "Assessment"
    },
    {
      "title": "Dedicated Career & Admits Desk",
      "description": "Verified hiring partners, resume clinics, mock interviews, and Ivy League / Top-20 admissions guidance.",
      "icon": "briefcase",
      "badge": "Outcomes"
    },
    {
      "title": "Parent & Student Portal",
      "description": "Track attendance, study guides, practice scores, tuition receipts, and digital certificates online.",
      "icon": "graduation-cap",
      "badge": "Connected"
    }
  ],
  "showcase_title": "Live Programs, Active Cohorts & Verified Outcomes",
  "showcase_subtitle": `Synced directly from our ${BRAND_LOGO_TEXT} ERP database \u2014 filter active programs, inspect upcoming cohort schedules, and view graduate career offers.`,
  "testimonials_json": [
    {
      "name": "Emily Carter",
      "role": "Software Engineer",
      "organization": "Placed at Stripe ($132K Offer)",
      "quote": "The structured cohorts, weekly system design reviews, and mentor code critiques gave me the confidence to land three competitive US tech offers.",
      "rating": 5
    },
    {
      "name": "Lucas Romero",
      "role": "1580 SAT & AP Scholar",
      "organization": "Admitted to MIT & Columbia",
      "quote": "Adaptive practice tests, curated study modules, and weekly 1-on-1 office hours raised my SAT score by 240 points in four months.",
      "rating": 5
    },
    {
      "name": "Hannah O'Connor",
      "role": "Parent",
      "organization": "Honors SAT & AP Prep Cohort",
      "quote": "Transparent USD tuition schedules and weekly progress reports from the parent portal gave our family complete peace of mind.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the programs and cohort schedules shown here live?",
      "answer": `Yes! Every program, category, cohort schedule, learning center address, and outcome highlight is fetched live from our ${BRAND_LOGO_TEXT} Laravel ERP.`
    },
    {
      "question": "How do I book a free trial class or advising session?",
      "answer": "Use our Contact page and select 'Book a Free Trial Session'. Our academic advisors receive it immediately inside the ERP Admin Panel."
    },
    {
      "question": "Do you offer monthly installment options and scholarships?",
      "answer": "Yes, we offer 0% monthly tuition installment plans and merit scholarships up to $1,500 managed transparently through our ERP tuition desk."
    },
    {
      "question": "Are digital study guides and class recordings included?",
      "answer": "Every enrolled student receives LMS access to syllabus PDFs, full-length adaptive practice tests, class recordings, and revision notes."
    }
  ],
  "cta_banner_title": "Take the First Step Toward Your Dream Score & Career",
  "cta_banner_subtitle": "Speak with an academic advisor today and reserve your seat in the next upcoming cohort.",
  "cta_banner_button_text": "Request Advising Call",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT} Academy`,
  "about_subtitle": "Empowering ambitious US students across campuses with disciplined mentorship and modern learning technology.",
  "about_story": `Built on a culture of measurable score gains and career outcomes, ${BRAND_LOGO_TEXT} combines veteran Ivy League and industry mentors with an integrated Academy ERP covering admissions inquiries, trial classes, cohort scheduling, attendance, adaptive exams, LMS materials, and career tracking. Across our US learning centers and live online cohorts, thousands of students earn Top-20 university admissions and $120K+ career offers every year.`,
  "mission": "To make high-impact mentorship, adaptive exam analytics, and career-ready training accessible across every US campus and digital classroom.",
  "vision": "To be the most trusted US test prep and mentorship ecosystem where transparent academic analytics accelerate every student's personal best.",
  "values_json": [
    {
      "title": "Outcome Obsession",
      "description": "Every syllabus milestone and adaptive practice test is engineered for verifiable score and career gains."
    },
    {
      "title": "Personal Mentorship",
      "description": "Small cohort ratios ensuring individualized office hours and weekly performance feedback."
    },
    {
      "title": "Complete Transparency",
      "description": "Clear USD tuition structures, verified outcome records, and open parent communication."
    }
  ],
  "team_json": [
    {
      "name": "Prof. Daniel Whitmore",
      "role": "Academic Director",
      "bio": "15 years mentoring 99th-percentile SAT, MCAT, and GRE scorers and designing adaptive curricula."
    },
    {
      "name": "Claire Bennett",
      "role": "Head of Academic Advising",
      "bio": "Guides students and families on test prep strategy, merit scholarships, and Top-20 college roadmaps."
    },
    {
      "name": "Jordan Kim",
      "role": "Director of Career Outcomes & LMS",
      "bio": "Leads US employer hiring partnerships and our adaptive digital testing infrastructure."
    }
  ],
  "contact_email": "admissions@thrumble-coaching.com",
  "contact_phone": "+1 (617) 555-0182",
  "contact_address": "500 Boylston Street, Suite 410, Back Bay, Boston, MA 02116",
  "business_hours": "Mon \u2013 Sat: 8:30 AM \u2013 7:30 PM EST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Student & Inquiry Data We Collect\nWhen you inquire about a program, book a trial class, or register for academic advising on ${BRAND_LOGO_TEXT}, we collect your name, email, phone number, preferred program or center, academic background, and message details.\n\n## 2. Purpose of Collection\nYour information is stored securely in our academy ERP to schedule advising sessions, assign trial classes, share USD tuition plans, and communicate important cohort announcements.\n\n## 3. Protection of Academic Records (FERPA Aligned)\nStudent attendance, practice exam scores, tuition receipts, and completion certificates are strictly restricted to authorized academy staff, instructors, and the respective student or parent/guardian.\n\n## 4. No Unauthorized Sharing\nWe never sell student contact details to third-party marketers. Career placement records are shared with verified US hiring partners only with explicit student consent.\n\n## 5. Contact & Data Requests\nReach our Academic Administration Desk at admissions@thrumble-coaching.com to update or delete your inquiry profile.`,
  "terms_of_service_content": `## 1. Admissions & Cohort Allocation\nProgram tuition (in USD), cohort timings, and seat capacities displayed on this website reflect live data from ${BRAND_LOGO_TEXT} ERP and remain subject to final enrollment confirmation.\n\n## 2. Trial Classes & Advising\nFree trial sessions are subject to instructor availability and scheduled through our advising desk after inquiry submission.\n\n## 3. Code of Academic Conduct\nEnrolled students agree to abide by attendance standards, exam integrity policies, and LMS copyright guidelines restricting redistribution of proprietary study materials.\n\n## 4. Tuition Installments & Refunds\nTuition fees, installment schedules, and refund windows are governed by the official Enrollment Agreement issued at the time of registration.\n\n## 5. Governing Law\nThese terms are governed by the laws of the Commonwealth of Massachusetts and applicable US Federal law, subject to the jurisdiction of courts in Suffolk County, Massachusetts.`,
  "footer_description": "US test prep, academic mentorship & career academy ERP powering SAT, ACT, MCAT, GMAT, and engineering cohorts.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/coaching-erp",
    "twitter": "https://x.com/coaching_erp",
    "instagram": "https://instagram.com/coaching.erp"
  },
  "primary_color": "#2563EB",
  "accent_color": "#FACC15"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "coaching",
  "stats": {
    "courses_count": 18,
    "batches_count": 42,
    "students_count": 18500,
    "branches_count": 12,
    "placements_count": 1420
  },
  "categories": [
    {
      "id": 1,
      "name": "Engineering & AI",
      "slug": "tech",
      "description": "Full-stack, Cloud & GenAI career accelerators"
    },
    {
      "id": 2,
      "name": "College & Grad Test Prep",
      "slug": "competitive",
      "description": "SAT, ACT, MCAT, LSAT & AP exam mastery"
    },
    {
      "id": 3,
      "name": "Business & Finance",
      "slug": "finance",
      "description": "GMAT Focus, GRE, CFA & Financial Modeling"
    }
  ],
  "courses": [
    {
      "id": 1,
      "category_id": 1,
      "name": "Full-Stack Software & Cloud Engineering Bootcamp",
      "code": "FSW-2026",
      "duration_value": 6,
      "duration_unit": "months",
      "delivery_mode": "hybrid",
      "base_fee": 3600,
      "total_fee": 3600,
      "description": "Hands-on TypeScript, Next.js, Node.js, Docker & system design with live production capstones.",
      "status": "active"
    },
    {
      "id": 2,
      "category_id": 2,
      "name": "SAT & ACT 99th-Percentile Mastery Track",
      "code": "SAT-1600",
      "duration_value": 16,
      "duration_unit": "weeks",
      "delivery_mode": "hybrid",
      "base_fee": 1450,
      "total_fee": 1450,
      "description": "Adaptive Digital SAT & ACT math, reading, and writing drills with weekly proctored mock exams.",
      "status": "active"
    },
    {
      "id": 3,
      "category_id": 2,
      "name": "MCAT 520+ Intensive Pre-Med Prep",
      "code": "MCAT-26",
      "duration_value": 20,
      "duration_unit": "weeks",
      "delivery_mode": "online",
      "base_fee": 2800,
      "total_fee": 2800,
      "description": "Comprehensive Biology, Biochemistry, CARS, and Psych/Soc review with 10 full-length AAMC-style tests.",
      "status": "active"
    },
    {
      "id": 4,
      "category_id": 3,
      "name": "GMAT Focus & CFA Level I Fast-Track",
      "code": "GMAT-26",
      "duration_value": 14,
      "duration_unit": "weeks",
      "delivery_mode": "hybrid",
      "base_fee": 1950,
      "total_fee": 1950,
      "description": "Data Insights, Quantitative Reasoning, and financial modeling tailored for M7 MBA & finance candidates.",
      "status": "active"
    }
  ],
  "batches": [
    {
      "id": 1,
      "course_id": 1,
      "name": "FSW Morning Alpha Cohort",
      "code": "FSW-M01",
      "start_date": "2027-01-10",
      "start_time": "09:00",
      "end_time": "11:30",
      "capacity": 35,
      "delivery_mode": "hybrid",
      "status": "open"
    },
    {
      "id": 2,
      "course_id": 2,
      "name": "Digital SAT Spring Evening Cohort",
      "code": "SAT-E04",
      "start_date": "2027-01-15",
      "start_time": "16:30",
      "end_time": "19:00",
      "capacity": 24,
      "delivery_mode": "in-person",
      "status": "open"
    },
    {
      "id": 3,
      "course_id": 3,
      "name": "MCAT Weekend Executive Cohort",
      "code": "MCAT-W02",
      "start_date": "2027-01-18",
      "start_time": "10:00",
      "end_time": "14:00",
      "capacity": 30,
      "delivery_mode": "online",
      "status": "open"
    }
  ],
  "placements": [
    {
      "id": 1,
      "company_name": "Stripe (San Francisco, CA)",
      "job_title": "Software Engineer",
      "annual_package_lpa": 132000,
      "placement_date": "2026-10-12",
      "status": "placed"
    },
    {
      "id": 2,
      "company_name": "Deloitte Consulting (Boston, MA)",
      "job_title": "Cloud & Data Analyst",
      "annual_package_lpa": 115000,
      "placement_date": "2026-10-28",
      "status": "placed"
    },
    {
      "id": 3,
      "company_name": "HubSpot (Cambridge, MA)",
      "job_title": "Frontend Product Engineer",
      "annual_package_lpa": 124000,
      "placement_date": "2026-11-05",
      "status": "placed"
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "Back Bay Flagship Center",
      "code": "BOS-HQ",
      "city": "Boston",
      "state": "MA",
      "phone": "+1 (617) 555-0182",
      "is_main": true
    },
    {
      "id": 2,
      "name": "Downtown Austin Learning Hub",
      "code": "ATX-DT",
      "city": "Austin",
      "state": "TX",
      "phone": "+1 (512) 555-0194",
      "is_main": false
    }
  ]
};
