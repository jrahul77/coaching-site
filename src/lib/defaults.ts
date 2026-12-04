import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "coaching",
  brand: "thrumble.coaching",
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
    "label": "Book a Free Demo Class"
  },
  {
    "value": "admission_enquiry",
    "label": "Course Admission & Fee Enquiry"
  },
  {
    "value": "scholarship_test",
    "label": "Merit Scholarship Test"
  },
  {
    "value": "counselling",
    "label": "1-on-1 Academic Counselling"
  },
  {
    "value": "general",
    "label": "General Institute Inquiry"
  }
],
  extraFields: [
  {
    "key": "course_interest",
    "label": "Course / Program of Interest",
    "placeholder": "e.g., Full-Stack Engineering / JEE / UPSC"
  },
  {
    "key": "preferred_mode",
    "label": "Preferred Study Mode",
    "placeholder": "Classroom / Hybrid / Live Online"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Free Counselling & Demo",
    "desc": "Meet an academic mentor and attend a live demo session to evaluate teaching rigor."
  },
  {
    "step": "02",
    "title": "Batch & LMS Enrollment",
    "desc": "Select your convenient morning, evening, or weekend cohort with flexible installments."
  },
  {
    "step": "03",
    "title": "Weekly CBT Tests & Mentoring",
    "desc": "Benchmark progress through timed mock exams, analytics dashboards, and doubt clinics."
  },
  {
    "step": "04",
    "title": "Placement & Rank Achievement",
    "desc": "Unlock mock interviews, recruiter drives, and verifiable digital completion certificates."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.coaching",
  "tagline": "Multi-Branch Coaching Institute & Learning Excellence ERP",
  "logo_text": "thrumble.coaching",
  "announcement_bar": "Admissions Open for 2026-27 Batches \u2014 Book a Free Live Demo Class & Merit Scholarship Test!",
  "announcement_active": true,
  "hero_badge": "Live Multi-Branch Academy \u2022 Real-Time Batch & LMS ERP",
  "hero_title": "Launch Top Ranks & High-Growth Careers with Structured Mentorship",
  "hero_subtitle": "Explore live courses, upcoming classroom and hybrid batches, verified student placements, and instant counselling \u2014 connected directly to our thrumble.coaching Institute ERP.",
  "hero_cta_text": "Book Free Demo Class",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Browse Live Courses",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Students Mentored",
      "value": "18,500",
      "suffix": "+"
    },
    {
      "label": "Placement & Selection Rate",
      "value": "94",
      "suffix": "%"
    },
    {
      "label": "Active Study Branches",
      "value": "12",
      "suffix": ""
    },
    {
      "label": "Expert Faculty Mentors",
      "value": "140",
      "suffix": "+"
    }
  ],
  "features_section_title": "Why Toppers & Learners Choose Our Academy",
  "features_section_subtitle": "Every classroom, mentor, mock test, and fee installment runs seamlessly on our institute ERP.",
  "features_json": [
    {
      "title": "Structured Courses & Syllabi",
      "description": "Industry-aligned curricula with transparent durations, delivery modes, and GST-compliant fee plans.",
      "icon": "book-open",
      "badge": "Curriculum"
    },
    {
      "title": "Live Classroom & Hybrid Batches",
      "description": "Morning, evening, and weekend cohorts with real-time seat capacity and mentor allocation.",
      "icon": "users",
      "badge": "Flexible"
    },
    {
      "title": "Interactive Demo Classes",
      "description": "Experience faculty teaching style firsthand through scheduled online and campus demo sessions.",
      "icon": "presentation",
      "badge": "Try Free"
    },
    {
      "title": "Weekly Mock Exams & Analytics",
      "description": "Timed CBT tests, percentile ranking, and topic-wise performance feedback inside our LMS.",
      "icon": "award",
      "badge": "Assessment"
    },
    {
      "title": "Dedicated Placement Cell",
      "description": "Verified hiring drives, resume clinics, mock interviews, and transparent placement packages.",
      "icon": "briefcase",
      "badge": "Careers"
    },
    {
      "title": "Parent & Student Portal",
      "description": "Track attendance, study materials, assignments, fee receipts, and digital certificates online.",
      "icon": "graduation-cap",
      "badge": "Connected"
    }
  ],
  "showcase_title": "Live Courses, Active Batches & Verified Placements",
  "showcase_subtitle": "Synced directly from our thrumble.coaching ERP database \u2014 filter active courses, inspect upcoming batch timings, and view student placement outcomes.",
  "testimonials_json": [
    {
      "name": "Sneha Patil",
      "role": "Software Engineer",
      "organization": "Placed at Infosys Digital",
      "quote": "The structured batches, weekly mock exams, and mentor code reviews gave me the confidence to crack three technical offers.",
      "rating": 5
    },
    {
      "name": "Rohan Verma",
      "role": "AIR 142 Qualifier",
      "organization": "Engineering Entrance Batch",
      "quote": "Daily attendance tracking, curated study notes, and instant doubt-clearing kept my preparation completely disciplined.",
      "rating": 5
    },
    {
      "name": "Priyanka Nair",
      "role": "Parent",
      "organization": "Foundation Program",
      "quote": "Transparent fee schedules and regular progress reports from the ERP portal gave our family complete peace of mind.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the courses and batch timings shown here live?",
      "answer": "Yes! Every course, category, batch schedule, branch address, and placement highlight is fetched live from our thrumble.coaching Laravel ERP."
    },
    {
      "question": "How do I book a free demo class or counselling session?",
      "answer": "Use our Contact page and select 'Demo Class / Admission Enquiry'. Our counsellors receive it immediately inside the ERP Admin Panel."
    },
    {
      "question": "Do you offer installment options for course fees?",
      "answer": "Yes, our institute supports flexible fee installment plans managed transparently through our ERP fee desk."
    },
    {
      "question": "Are digital study materials and recordings included?",
      "answer": "Every enrolled student receives LMS access to syllabus PDFs, assignments, practice tests, and revision notes."
    }
  ],
  "cta_banner_title": "Take the First Step Toward Your Target Rank",
  "cta_banner_subtitle": "Talk to an academic counsellor today and reserve your seat in the next upcoming batch.",
  "cta_banner_button_text": "Request Counselling Call",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.coaching Academy",
  "about_subtitle": "Empowering ambitious learners across branches with disciplined mentorship and modern learning technology.",
  "about_story": "Built on a culture of measurable outcomes, thrumble.coaching combines veteran faculty mentors with an integrated Institute ERP covering enquiries, demo classes, batch scheduling, attendance, online exams, LMS materials, and placement tracking. Across our campuses and online cohorts, thousands of students achieve top competitive ranks and corporate placements every year.",
  "mission": "To make high-impact mentorship, structured testing, and career-ready training accessible across every branch and digital classroom.",
  "vision": "To be the most trusted coaching ecosystem where transparent academic analytics accelerate every student's personal best.",
  "values_json": [
    {
      "title": "Outcome Obsession",
      "description": "Every syllabus milestone and mock test is engineered for verifiable exam and career success."
    },
    {
      "title": "Personal Mentorship",
      "description": "Small batch ratios ensuring individual doubt resolution and weekly feedback."
    },
    {
      "title": "Complete Transparency",
      "description": "Clear fee structures, published placement records, and open parent communication."
    }
  ],
  "team_json": [
    {
      "name": "Prof. Siddharth Rao",
      "role": "Academic Director",
      "bio": "15 years mentoring national exam toppers and designing outcome-driven curricula."
    },
    {
      "name": "Neha Kulkarni",
      "role": "Head of Student Counselling",
      "bio": "Guides learners on course selection, scholarships, and tailored study roadmaps."
    },
    {
      "name": "Vikramaditya Mehta",
      "role": "Director of Placements & LMS",
      "bio": "Leads corporate hiring partnerships and digital assessment infrastructure."
    }
  ],
  "contact_email": "admissions@thrumble-coaching.com",
  "contact_phone": "+91 80 4123 7890",
  "contact_address": "4th Floor, Vidya Arcade, Indiranagar 100 Feet Road, Bengaluru, Karnataka 560038",
  "business_hours": "Mon \u2013 Sun: 8:00 AM \u2013 8:00 PM IST",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Student & Enquiry Data We Collect\nWhen you enquire about a course, book a demo class, or register for counselling on thrumble.coaching, we collect your name, email, phone number, preferred course or branch, academic background, and message details.\n\n## 2. Purpose of Collection\nYour information is stored securely in our institute ERP to schedule counselling sessions, assign demo classes, share fee structures, and communicate important batch announcements.\n\n## 3. Protection of Academic Records\nStudent attendance, examination attempts, fee receipts, and certificates are strictly restricted to authorized institute staff, faculty, and the respective student/guardian.\n\n## 4. No Unauthorized Sharing\nWe never sell student contact details to third-party telemarketers. Placement records are shared with verified hiring partners only with student consent.\n\n## 5. Contact & Data Requests\nReach our Academic Administration Desk at admissions@thrumble-coaching.com to update or remove your enquiry profile.",
  "terms_of_service_content": "## 1. Admissions & Batch Allocation\nCourse fees, batch timings, and seat capacities displayed on this website reflect live data from thrumble.coaching ERP and remain subject to final admission confirmation and document verification.\n\n## 2. Demo Classes & Counselling\nFree demo sessions are subject to faculty availability and scheduled through our counselling desk after enquiry submission.\n\n## 3. Code of Academic Conduct\nEnrolled students agree to abide by classroom attendance norms, examination integrity policies, and LMS copyright guidelines restricting redistribution of study materials.\n\n## 4. Fee Installments & Refunds\nTuition fees, GST applicability, and refund windows are governed by the official Admission Policy issued at the time of enrollment.\n\n## 5. Governing Law\nThese terms are governed by the laws of India, subject to the jurisdiction of courts in Bengaluru, Karnataka.",
  "footer_description": "Multi-branch coaching institute & learning ERP powering competitive exam prep, skill bootcamps, and career placements.",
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
      "name": "Engineering & Tech",
      "slug": "tech",
      "description": "Full-stack, Cloud & AI career bootcamps"
    },
    {
      "id": 2,
      "name": "Competitive Exams",
      "slug": "competitive",
      "description": "JEE, NEET & National Entrance coaching"
    },
    {
      "id": 3,
      "name": "Finance & Commerce",
      "slug": "finance",
      "description": "CA Foundation, CFA & Analytics"
    }
  ],
  "courses": [
    {
      "id": 1,
      "category_id": 1,
      "name": "Full-Stack Enterprise Web & Cloud Bootcamp",
      "code": "FSW-2026",
      "duration_value": 6,
      "duration_unit": "months",
      "delivery_mode": "hybrid",
      "base_fee": 48000,
      "total_fee": 56640,
      "description": "Hands-on TypeScript, Next.js, Laravel, Docker & system design with live capstone projects.",
      "status": "active"
    },
    {
      "id": 2,
      "category_id": 2,
      "name": "JEE Main & Advanced 1-Year Rank Booster",
      "code": "JEE-RB26",
      "duration_value": 12,
      "duration_unit": "months",
      "delivery_mode": "offline",
      "base_fee": 85000,
      "total_fee": 100300,
      "description": "Intensive Physics, Chemistry, and Mathematics daily practice with weekly CBT rank tests.",
      "status": "active"
    },
    {
      "id": 3,
      "category_id": 1,
      "name": "Applied Data Science & GenAI Engineering",
      "code": "DS-AI26",
      "duration_value": 5,
      "duration_unit": "months",
      "delivery_mode": "online",
      "base_fee": 52000,
      "total_fee": 61360,
      "description": "Python, SQL, ML pipelines, LLM engineering, and production deployment mentorship.",
      "status": "active"
    },
    {
      "id": 4,
      "category_id": 3,
      "name": "Chartered Accountancy Foundation Fast-Track",
      "code": "CAF-2026",
      "duration_value": 4,
      "duration_unit": "months",
      "delivery_mode": "hybrid",
      "base_fee": 28000,
      "total_fee": 33040,
      "description": "Accounting, Mercantile Law, Quantitative Aptitude, and Economics with mock boards.",
      "status": "active"
    }
  ],
  "batches": [
    {
      "id": 1,
      "course_id": 1,
      "name": "FSW Morning Alpha Batch",
      "code": "FSW-M01",
      "start_date": "2027-01-10",
      "start_time": "08:30",
      "end_time": "11:00",
      "capacity": 40,
      "delivery_mode": "hybrid",
      "status": "open"
    },
    {
      "id": 2,
      "course_id": 2,
      "name": "JEE Target Evening Cohort",
      "code": "JEE-E04",
      "start_date": "2027-01-15",
      "start_time": "16:30",
      "end_time": "19:30",
      "capacity": 60,
      "delivery_mode": "offline",
      "status": "open"
    },
    {
      "id": 3,
      "course_id": 3,
      "name": "GenAI Weekend Executive Batch",
      "code": "AI-W02",
      "start_date": "2027-01-18",
      "start_time": "10:00",
      "end_time": "14:00",
      "capacity": 35,
      "delivery_mode": "online",
      "status": "open"
    }
  ],
  "placements": [
    {
      "id": 1,
      "company_name": "Atlassian India",
      "job_title": "Associate Software Engineer",
      "annual_package_lpa": 18.5,
      "placement_date": "2026-10-12",
      "status": "placed"
    },
    {
      "id": 2,
      "company_name": "Deloitte Digital",
      "job_title": "Cloud & Data Analyst",
      "annual_package_lpa": 12.4,
      "placement_date": "2026-10-28",
      "status": "placed"
    },
    {
      "id": 3,
      "company_name": "Razorpay",
      "job_title": "Frontend Product Engineer",
      "annual_package_lpa": 16.0,
      "placement_date": "2026-11-05",
      "status": "placed"
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "Indiranagar Flagship Campus",
      "code": "BLR-HQ",
      "city": "Bengaluru",
      "state": "Karnataka",
      "phone": "+91 80 4123 7890",
      "is_main": true
    },
    {
      "id": 2,
      "name": "HSR Layout Tech Center",
      "code": "BLR-HSR",
      "city": "Bengaluru",
      "state": "Karnataka",
      "phone": "+91 80 4123 7891",
      "is_main": false
    }
  ]
};
