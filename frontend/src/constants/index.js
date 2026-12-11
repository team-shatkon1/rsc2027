export const FEATURE_FLAGS = {
    enableHackathon: false,
};

export const SYMPOSIUM_INFO = {
    title: "9th Research Symposium On Computing (RSC 2027)",
    shortDateLabel: "18th, 19th & 20th MARCH 2027",
    datesText: "18th, 19th & 20th March 2027",
    countdownTargetISO: "2027-03-18T00:00:00+05:30",
    registrationStartISO: "2027-01-01T00:00:00+05:30",
    registrationStartDisplay: "1st January 2027",
    email: "wceacmsc@gmail.com",
    website: "https://rsc.wce.ac.in/",
};

export const IMPORTANT_DATES = [
    { title: "Registration Starts on", date: "1st January 2027" },
    { title: "Last Date for Registration", date: "30th January 2027" },
    { title: "Last Date for Submission", date: "30th January 2027" },
    { title: "Symposium Dates", date: "18th, 19th & 20th March 2027" },
    { title: "Results and Prize Distribution", date: "20th March 2027" },
];

export const REGISTRATION_FEES = {
    poster: {
        id: "poster",
        title: "Poster Presentation",
        target: "Postgraduate (PG) Students",
        wceFee: "FREE",
        wceHighlight: "FREE for WCE Students",
        regularFee: "₹199/-",
        lateFee: "₹250/-",
        feeBasis: "per team",
        includes: "Breakfast and Tea",
        link: "/posterpresentation",
        features: [
            "Free registration exclusively for WCE students",
            "Regular: ₹199/- per team | Late: ₹250/- per team (Other Institutes)",
            "Includes: Breakfast and Tea",
            "Requires both PowerPoint Presentation (PPT) and Research Summary",
            "Constructive feedback from academic evaluators",
            "College ID card verification",
        ],
    },
    ips: {
        id: "ips",
        title: "Innovative Project Showcasing",
        target: "Undergraduate (UG) Teams (Max. 3 Members)",
        wceFee: "FREE",
        wceHighlight: "FREE for WCE Students",
        regularFee: "₹199/-",
        lateFee: "₹250/-",
        feeBasis: "per team",
        includes: "Breakfast and Tea",
        maxTeamSize: 3,
        link: "/ips",
        features: [
            "Free registration exclusively for WCE students",
            "Regular: ₹199/- per team | Late: ₹250/- per team (Other Institutes)",
            "Includes: Breakfast and Tea",
            "Team participation: 1 to 3 members (including team leader)",
            "Requires both PowerPoint Presentation (PPT) and Research Summary",
            "Evaluation by academic and industry judges",
        ],
    },
    workshop: {
        id: "workshop",
        title: "Ph.D. Research Workshop",
        target: "Ph.D. Scholars & Researchers",
        earlyBirdFee: "₹800/-",
        lateFee: "₹1000/-",
        includes: "2 days of Breakfast, Lunch, and Tea. Notepad and Pen kit will be provided.",
        link: "/phd-workshop",
        features: [
            "Includes: 2 days of Breakfast, Lunch, and Tea. Notepad and Pen kit will be provided.",
            "Day 1: Four structured Research Problem-Solving sessions",
            "Day 2: Dedicated 30-minute 1-on-1 expert mentoring session",
            "Advance domain-based abstract review",
            "Guidance on bottlenecks, methodology, and validation",
            "Online fee payment with receipt upload",
        ],
    },
};

export const ABSTRACT_PUBLICATION_NOTICE =
    "Abstracts submitted by faculty members and M.Tech. students will be published in the RSC Proceedings carrying an ISBN. These abstracts will not be considered for any further publication.";

export const TRACK_ACTIVITIES = [
    {
        id: 1,
        title: "Poster Presentation",
        subtitle: "PG Students • Day 3",
        wceBadge: "WCE: FREE",
        otherFeeBadge: "Others: ₹199 / ₹250 (per team)",
        description:
            "Intended for postgraduate (PG) students to communicate research questions, methods, findings, or work in progress in a concise visual format. Requires both a PPT and a Research Summary.",
        logo: "/activities/2.png",
        url: "/posterpresentation",
        ctaText: "Register for Poster",
        highlight: false,
    },
    {
        id: 2,
        title: "Innovative Project Showcasing",
        subtitle: "UG Teams (Max 3) • Day 3",
        wceBadge: "WCE: FREE",
        otherFeeBadge: "Others: ₹199 / ₹250 (per team)",
        description:
            "Intended for undergraduate (UG) teams (maximum 3 members) to present a project, prototype, or technical solution. Requires both a PPT and a Research Summary.",
        logo: "/activities/1.png",
        url: "/ips",
        ctaText: "Register for IPS",
        highlight: false,
    },
    {
        id: 3,
        title: "Ph.D. Research Workshop",
        subtitle: "Ph.D. Scholars • Days 1 & 2",
        wceBadge: "Early Bird: ₹800/-",
        otherFeeBadge: "Late: ₹1000/-",
        description:
            "A hands-on workshop featuring four research problem-solving sessions on Day 1 and a dedicated 30-minute one-on-one domain-expert mentoring session on Day 2.",
        logo: "/activities/3.png",
        url: "/phd-workshop",
        ctaText: "Register for Workshop",
        highlight: true,
    },
];

export const DAY1_WORKSHOP_SESSIONS = [
    {
        session: "Session 1",
        title: "Research Gap Identification and Problem Formulation using AI tools",
    },
    {
        session: "Session 2",
        title: "Research Objectives and Critical Literature Review with AI-assisted analysis",
    },
    {
        session: "Session 3",
        title: "Methodology, Algorithms, and Optimization Strategies using AI-driven approaches",
    },
    {
        session: "Session 4",
        title: "Experimental Design, Validation, and Research Credibility with AI-assisted evaluation",
    },
];

export const SUBMISSION_REQUIREMENTS = [
    {
        title: "Poster & Presentation Submissions (PPT + Research Summary)",
        content:
            "Both Poster Presentation and Innovative Project Showcasing (IPS) submissions require two documents: (1) a PowerPoint presentation (.ppt or .pptx) and (2) a Research Summary document (.doc or .docx).",
    },
    {
        title: "Adherence to Format",
        content:
            "All presentations (PPTs, posters, or showcases) must strictly follow the provided format and guidelines published by the organisers.",
    },
    {
        title: "Equal Contribution",
        content:
            "Team events (Innovative Project Showcasing, max 3 members) require equal contribution from all registered members during presentations.",
    },
    {
        title: "Originality & Citations",
        content:
            "Submissions must be original, with proper citations for any referenced material. Plagiarism may lead to disqualification.",
    },
    {
        title: "Time Management",
        content:
            "Participants must adhere to the allotted time slots for their presentations, showcases, or mentoring sessions.",
    },
    {
        title: "Advance Abstract & ID Verification",
        content:
            "Ph.D. Workshop scholars must submit their research abstract in advance for domain-based expert matching. Every participant must upload a valid College / Institute ID Card.",
    },
];

export const SUBMISSION_TEMPLATES = [
    {
        id: "ppt-template",
        label: "Download PPT Template",
        description: "Official PowerPoint presentation template for Poster & Project Showcase.",
        available: false,
        url: null,
        statusNote: "Official template will be published shortly by faculty coordinators.",
    },
    {
        id: "research-summary-template",
        label: "Download Research Summary Template",
        description: "Official Research Summary document template for Poster & Project Showcase.",
        available: false,
        url: null,
        statusNote: "Official template will be published shortly by faculty coordinators.",
    },
];

export const COMMITTEES = {
    patrons: [
        {
            id: 1,
            name: "Prof. Dr. Surendra S. Rathod",
            post: "Director",
            info: "WCE Sangli",
        },
        {
            id: 2,
            name: "Mr. Amol Chavan",
            post: "Member, Admin Council",
            info: "WCE Sangli",
        },
    ],
    conveners: [
        {
            id: 1,
            name: "Dr. Anil R. Surve",
            post: "Head, Department of CSE",
            info: "WCE Sangli",
        },
        {
            id: 2,
            name: "Dr. Umesh B. Chavan",
            post: "Head, Department of IT",
            info: "WCE Sangli",
        },
        {
            id: 3,
            name: "Dr. Vivek N. Waghmare",
            post: "Head, Department of AI&ML",
            info: "WCE Sangli",
        },
        {
            id: 4,
            name: "Dr. A. J. Umbarkar",
            post: "Dean Research",
            info: "WCE Sangli",
        },
    ],
    chair: {
        id: 1,
        name: "Dr. Medha A. Shah",
        post: "Associate Professor, Dean CAS",
        info: "WCE Sangli",
    },
    coordinator: {
        id: 1,
        name: "Ms. Pooja D. Mundada",
        post: "Assistant Professor, CSE",
        info: "WCE Sangli",
    },
    organizing: [
        { id: 1, name: "Ms. N. L. Mudegol", post: "Department of CSE", info: "WCE Sangli" },
        { id: 2, name: "Mr. A. A. Urunkar", post: "Department of CSE", info: "WCE Sangli" },
        { id: 3, name: "Ms. A. S. Pawar", post: "Department of CSE", info: "WCE Sangli" },
        { id: 4, name: "Mr. K. S. Khandagle", post: "Department of CSE", info: "WCE Sangli" },
        { id: 5, name: "Mr. V. R. Mali", post: "Department of CSE", info: "WCE Sangli" },
        { id: 6, name: "Mr. M. G. Rathi", post: "Department of IT", info: "WCE Sangli" },
        { id: 7, name: "Mr. S. V. Kulkarni", post: "Department of IT", info: "WCE Sangli" },
        { id: 8, name: "Dr. S. S. Solapure", post: "Department of IT", info: "WCE Sangli" },
        { id: 9, name: "Ms. S. S. Malgave", post: "Department of AI&ML", info: "WCE Sangli" },
        { id: 10, name: "Dr. M. M. Patil", post: "Department of AI&ML", info: "WCE Sangli" },
    ],
    advisory: [
        { id: 1, name: "Dr. Ashish Kuvelkar", post: "Senior Director", info: "CDAC, Pune" },
        { id: 2, name: "Dr. Brijesh Iyer", post: "Associate Professor", info: "BATU, Lonere" },
        { id: 3, name: "Dr. R. Venkateswaran", post: "Chief Technology Officer", info: "Persistent, Pune" },
        { id: 4, name: "Dr. Shashidhar Koolagudi", post: "Professor", info: "NIT, Surathkal" },
        { id: 5, name: "Dr. Sanjeev J. Wagh", post: "Professor", info: "GOCE, Karad" },
        { id: 6, name: "Dr. B. F. Momin", post: "Professor", info: "WCE, Sangli" },
    ],
};

export const CONTACTS = [
    { name: "Mr. K. S. Khandagle", role: "Organizing Committee", phone: "99228 71700", tel: "9922871700" },
    { name: "Ms. S. S. Malgave", role: "Organizing Committee", phone: "77740 09161", tel: "7774009161" },
    { name: "Mr. S. V. Kulkarni", role: "Organizing Committee", phone: "83293 91723", tel: "8329391723" },
];

// Inactive draft configuration for unconfirmed Hackathon (disabled by default)
export const HACKATHON_DRAFT_CONFIG = {
    enabled: FEATURE_FLAGS.enableHackathon,
    status: "pending_approval",
    title: "Hackathon",
    url: "/hackathon",
};
