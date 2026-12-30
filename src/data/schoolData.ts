export type PageId =
  | 'home'
  | 'about'
  | 'academics'
  | 'facilities'
  | 'events'
  | 'alumni'
  | 'contact';

export const SCHOOL_IMAGES = {
  heroCampus: '/src/assets/images/hero_school_campus_1798607480699.jpg',
  library: '/src/assets/images/about_school_library_1798607481727.jpg',
  ictLab: '/src/assets/images/facility_ict_lab_1798607481992.jpg',
  culturalEvent: '/src/assets/images/event_cultural_annual_1798607482038.jpg',
  communityCourtyard: '/src/assets/images/event_community_garden_1798607483580.jpg',
  giridihLandscape: '/src/assets/images/campus_giridih_landscape_1798607483403.jpg',
} as const;

export const SCHOOL_INFO = {
  name: 'Government Middle School Chirki',
  shortName: 'GMS Chirki',
  hindiName: 'राजकीय मध्य विद्यालय चिरकी',
  udise: '20061000101',
  established: 1935,
  session: '2025–26',
  classes: 'Classes 1 to 8',
  medium: 'Hindi Medium',
  genderType: 'Co-Educational',
  management: 'Government (State / DoE)',
  affiliation: 'JAC / Jharkhand State Curriculum',
  principalName: 'Babita Kumari',
  principalRole: 'Principal / Headmistress',
  email: 'babita02pandey@gmail.com',
  postalAddress: 'CHIRKI, PO-PIRTAND, PS-PIRTAND, GIRIDIH-825108',
  coordinates: {
    primary: {lat: 24.0418754, lng: 86.1616701, label: 'School Campus Location'},
    udise: {lat: 24.04018, lng: 86.158155, label: 'UDISE+ Geo-Tag Reference'},
  },
  directionsUrl:
    'https://www.google.com/maps/place/Middle+School,+Chirki/@24.0419374,86.1609431,353m/data=!3m1!1e3!4m6!3m5!1s0x39f4073399bdc377:0x757600d1c890fee6!8m2!3d24.0418754!4d86.1616701!16s%2Fg%2F11h3kx072g',
} as const;

export const ADMIN_DETAILS = [
  {label: 'School Name', value: 'Government Middle School Chirki'},
  {label: 'UDISE+ Code', value: '20061000101', mono: true},
  {label: 'Year of Establishment', value: '1935', mono: true},
  {label: 'Cluster', value: 'GOVT MS CHIRKI'},
  {label: 'Village', value: 'Chirki'},
  {label: 'Gram Panchayat', value: 'Chirki'},
  {label: 'Block', value: 'Pirtand'},
  {label: 'District', value: 'Giridih'},
  {label: 'State', value: 'Jharkhand'},
  {label: 'PIN Code', value: '825108', mono: true},
  {label: 'Assembly Constituency', value: 'Giridih'},
  {label: 'Parliamentary Constituency', value: 'Giridih'},
  {label: 'School Status', value: 'Operational'},
  {label: 'Residence Type', value: 'Non-Residential'},
  {label: 'Location Category', value: 'Rural'},
  {label: 'Medium of Instruction', value: 'Hindi'},
  {label: 'School Type', value: 'Co-Educational (Classes 1–8)'},
  {label: 'Curriculum Affiliation', value: 'Jharkhand Academic Council (JAC) / State Curriculum'},
] as const;

export const LEGACY_TIMELINE = [
  {
    year: '1935',
    title: 'Foundation in Chirki',
    description:
      'Established to bring foundational Hindi-medium schooling to children of Chirki and adjoining hamlets in Pirtand, Giridih.',
  },
  {
    year: '1950s–1980s',
    title: 'A Pillar of Rural Literacy',
    description:
      'Served successive generations of first-generation learners across Pirtand Block as a trusted community institution.',
  },
  {
    year: '2000',
    title: 'Jharkhand State Curriculum',
    description:
      'Aligned with the Jharkhand state education framework under JAC, widening access across primary and upper-primary grades.',
  },
  {
    year: '2010s',
    title: 'Inclusive Campus Expansion',
    description:
      'Strengthened campus safety and inclusivity with a pucca boundary wall, rainwater harvesting, ramp access with handrails, and separate sanitation blocks.',
  },
  {
    year: '2025–26',
    title: 'Digital Learning & Grade A Amenities',
    description:
      'Serving 327 students with 176 girls enrolled, active ICT computer lab and internet connectivity, and a 7/8 core amenities score.',
  },
] as const;

export interface ClassEnrollment {
  grade: string;
  shortLabel: string;
  boys: number;
  girls: number;
  total: number;
  stage: 'Primary' | 'Upper Primary';
}

export const CLASS_ENROLLMENT: ClassEnrollment[] = [
  {grade: 'Class 1', shortLabel: 'C1', boys: 2, girls: 1, total: 3, stage: 'Primary'},
  {grade: 'Class 2', shortLabel: 'C2', boys: 3, girls: 4, total: 7, stage: 'Primary'},
  {grade: 'Class 3', shortLabel: 'C3', boys: 6, girls: 6, total: 12, stage: 'Primary'},
  {grade: 'Class 4', shortLabel: 'C4', boys: 11, girls: 6, total: 17, stage: 'Primary'},
  {grade: 'Class 5', shortLabel: 'C5', boys: 7, girls: 6, total: 13, stage: 'Primary'},
  {grade: 'Class 6', shortLabel: 'C6', boys: 33, girls: 43, total: 76, stage: 'Upper Primary'},
  {grade: 'Class 7', shortLabel: 'C7', boys: 27, girls: 46, total: 73, stage: 'Upper Primary'},
  {grade: 'Class 8', shortLabel: 'C8', boys: 62, girls: 64, total: 126, stage: 'Upper Primary'},
];

export interface SocialCategoryRow {
  category: string;
  fullName: string;
  boys: number;
  girls: number;
  total: number;
  sharePercent: number;
  displayPercent: string;
}

export const SOCIAL_CATEGORIES: SocialCategoryRow[] = [
  {
    category: 'ST',
    fullName: 'Scheduled Tribe',
    boys: 103,
    girls: 110,
    total: 213,
    sharePercent: 65.1,
    displayPercent: '65%',
  },
  {
    category: 'OBC',
    fullName: 'Other Backward Classes',
    boys: 34,
    girls: 49,
    total: 83,
    sharePercent: 25.4,
    displayPercent: '25.4%',
  },
  {
    category: 'SC',
    fullName: 'Scheduled Caste',
    boys: 12,
    girls: 13,
    total: 25,
    sharePercent: 7.6,
    displayPercent: '7.6%',
  },
  {
    category: 'General',
    fullName: 'General Category',
    boys: 2,
    girls: 4,
    total: 6,
    sharePercent: 1.8,
    displayPercent: '1.8%',
  },
];

export const ENROLLMENT_TOTALS = {
  total: 327,
  boys: 151,
  girls: 176,
  girlsPerHundredBoys: 117,
  primaryTotal: 52,
  upperPrimaryTotal: 275,
} as const;

export const FACULTY_STATS = {
  totalTeachers: 4,
  male: 1,
  female: 3,
  regular: 2,
  contractPara: 2,
  computerTrained: 0,
  ptrActual: 82,
  ptrTarget: 30,
  studentsPerClassroom: 33,
  classroomsTotal: 10,
} as const;

export interface AmenityItem {
  name: string;
  category: 'Core Campus' | 'Learning Tools' | 'Sanitation & Access' | 'Safety & Environment';
  status: 'Available' | 'Not Available';
  detail: string;
}

export const AMENITIES_LIST: AmenityItem[] = [
  {
    name: 'Classrooms',
    category: 'Core Campus',
    status: 'Available',
    detail: '10 instructional rooms · 80% reported in good physical condition (~33 students/room)',
  },
  {
    name: 'Electricity Connection',
    category: 'Core Campus',
    status: 'Available',
    detail: 'Active campus electricity supply supporting classrooms and digital tools',
  },
  {
    name: 'Potable Drinking Water',
    category: 'Core Campus',
    status: 'Available',
    detail: 'Clean drinking water accessible to students and staff during school hours',
  },
  {
    name: 'Pucca Boundary Wall',
    category: 'Safety & Environment',
    status: 'Available',
    detail: 'Solid masonry enclosure safeguarding students and defining school grounds',
  },
  {
    name: 'Boys Toilets',
    category: 'Sanitation & Access',
    status: 'Available',
    detail: '2 functional units maintained for male students',
  },
  {
    name: 'Girls Toilets',
    category: 'Sanitation & Access',
    status: 'Available',
    detail: '3 functional units maintained to support attendance and dignity',
  },
  {
    name: 'CWSN-Friendly Toilet',
    category: 'Sanitation & Access',
    status: 'Available',
    detail: 'Dedicated accessible toilet facility for Children With Special Needs',
  },
  {
    name: 'Ramp & Handrails',
    category: 'Sanitation & Access',
    status: 'Available',
    detail: 'Step-free access ramp fitted with support handrails for barrier-free movement',
  },
  {
    name: 'Rainwater Harvesting',
    category: 'Safety & Environment',
    status: 'Available',
    detail: 'Installed water conservation system supporting sustainable campus practices',
  },
  {
    name: 'School Library',
    category: 'Learning Tools',
    status: 'Available',
    detail: 'Reading collection supporting Hindi literature, reference texts, and foundational literacy',
  },
  {
    name: 'ICT Computer Lab',
    category: 'Learning Tools',
    status: 'Available',
    detail: 'Computer-assisted learning lab introducing students to digital literacy',
  },
  {
    name: 'Internet Connectivity',
    category: 'Learning Tools',
    status: 'Available',
    detail: 'Active internet access supporting school administration and educational resources',
  },
  {
    name: 'Science Laboratory',
    category: 'Learning Tools',
    status: 'Not Available',
    detail: 'Currently unavailable on campus — noted transparently in UDISE+ 2025–26 records as a future priority',
  },
  {
    name: 'Dedicated Playground',
    category: 'Core Campus',
    status: 'Not Available',
    detail: 'Currently unavailable on campus — noted transparently in UDISE+ 2025–26 compliance audit',
  },
];

export type EventCategory =
  | 'All'
  | 'Annual & Cultural'
  | 'Sports & Wellness'
  | 'Awareness Drives'
  | 'Community & PTM';

export interface SchoolEvent {
  id: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  season: string;
  description: string;
  highlights: string[];
  image?: string;
}

export const SCHOOL_EVENTS: SchoolEvent[] = [
  {
    id: 'foundation-day',
    title: 'Annual School Function & Foundation Day',
    category: 'Annual & Cultural',
    season: 'Annual Calendar · Autumn / Winter',
    description:
      'Celebrating the legacy of Government Middle School Chirki since 1935 with student prize distributions, community speeches, and reflections on rural educational progress.',
    highlights: [
      'Academic and attendance recognition across Classes 1–8',
      'Participation from village elders, SMC members, and families',
      'Showcasing student essays, poems, and hand-crafted charts',
    ],
    image: SCHOOL_IMAGES.culturalEvent,
  },
  {
    id: 'national-cultural',
    title: 'Independence Day, Republic Day & Cultural Programs',
    category: 'Annual & Cultural',
    season: 'January & August',
    description:
      'Patriotic flag hoisting followed by folk music, group recitations, skits in Hindi, and traditional Jharkhand cultural performances uniting students and neighbours.',
    highlights: [
      'Morning parade and flag-hoisting ceremony in the courtyard',
      'Hindi poetry recitation and local heritage folk songs',
      'Encouraging stage confidence among first-generation learners',
    ],
  },
  {
    id: 'girl-child-awareness',
    title: 'Girl-Child Education & Enrollment Drive',
    category: 'Awareness Drives',
    season: 'Academic Session Opening',
    description:
      'Dedicated outreach supporting girls’ education in Chirki Panchayat—reflected in our school’s strong gender ratio of 117 girls per 100 boys across Classes 1 to 8.',
    highlights: [
      'Door-to-door household conversations on secondary transition after Class 8',
      'Highlighting scholarships, textbooks, and safe girls’ sanitation facilities',
      'Celebrating female student attendance and academic milestones',
    ],
    image: SCHOOL_IMAGES.communityCourtyard,
  },
  {
    id: 'sports-wellness',
    title: 'Annual Sports Meet & Morning Yoga Sessions',
    category: 'Sports & Wellness',
    season: 'Winter Term',
    description:
      'Community sports activities, track races, traditional rural games, and morning physical drills encouraging teamwork, stamina, and joyful participation.',
    highlights: [
      'Age-grouped races, kho-kho, and friendly relay events',
      'International Day of Yoga collective morning practice',
      'Balanced participation across boys and girls from Classes 1–8',
    ],
  },
  {
    id: 'health-hygiene',
    title: 'Health, Handwashing & Hygiene Awareness Drive',
    category: 'Sports & Wellness',
    season: 'Quarterly Observances',
    description:
      'Practical workshops on personal hygiene, safe drinking water, nutrition, and campus cleanliness aligned with Swachh Vidyalaya standards.',
    highlights: [
      'Guided handwashing demonstrations before Mid-Day Meal hours',
      'Cleanliness drives across classrooms, water stations, and toilets',
      'Coordination with local Pirtand health workers for periodic checkups',
    ],
  },
  {
    id: 'smc-ptm',
    title: 'Parent-Teacher Meetings & SMC Community Dialogues',
    category: 'Community & PTM',
    season: 'Regular Term Reviews',
    description:
      'Open discussions between parents, School Management Committee members, and teachers to monitor student attendance, reading fluency, and campus needs.',
    highlights: [
      'Individual learning updates for primary and upper-primary families',
      'Transparent sharing of school attendance and UDISE+ priorities',
      'Joint planning for campus upkeep and student transition to Class 9',
    ],
  },
];

export type AlumniField =
  | 'All'
  | 'Education'
  | 'Civil & Public Service'
  | 'Healthcare'
  | 'Engineering & Tech'
  | 'Agriculture & Enterprise';

export interface AlumniProfile {
  id: string;
  name: string;
  initials: string;
  batch: string;
  field: Exclude<AlumniField, 'All'>;
  role: string;
  location: string;
  story: string;
  isPlaceholder: boolean;
}

export const ALUMNI_PROFILES: AlumniProfile[] = [
  {
    id: 'alumni-1',
    name: 'Alumni Profile 01',
    initials: 'ED',
    batch: 'Batch Year · Update Here',
    field: 'Education',
    role: 'School Teacher / Educator',
    location: 'Giridih District, Jharkhand',
    story:
      'Reserved profile space for a former GMS Chirki student now serving as a teacher, professor, or educational mentor. Replace this entry with their real name, graduation batch, photograph, and personal message to current students.',
    isPlaceholder: true,
  },
  {
    id: 'alumni-2',
    name: 'Alumni Profile 02',
    initials: 'PS',
    batch: 'Batch Year · Update Here',
    field: 'Civil & Public Service',
    role: 'State / Public Administration Officer',
    location: 'Jharkhand',
    story:
      'Reserved profile space for an alumnus contributing to public administration, panchayat leadership, or civil services. Share their journey from Chirki classrooms to serving the wider community.',
    isPlaceholder: true,
  },
  {
    id: 'alumni-3',
    name: 'Alumni Profile 03',
    initials: 'HC',
    batch: 'Batch Year · Update Here',
    field: 'Healthcare',
    role: 'Doctor / Nurse / Health Professional',
    location: 'Jharkhand / India',
    story:
      'Reserved profile space for a graduate pursuing medicine, nursing, pharmacy, or rural community healthcare. Update with real details, batch year, and words of encouragement.',
    isPlaceholder: true,
  },
  {
    id: 'alumni-4',
    name: 'Alumni Profile 04',
    initials: 'ET',
    batch: 'Batch Year · Update Here',
    field: 'Engineering & Tech',
    role: 'Engineer / Technology Specialist',
    location: 'India',
    story:
      'Reserved profile space for a former student working in civil, electrical, mechanical, or software engineering. Highlight how curiosity sparked during school years shaped their career.',
    isPlaceholder: true,
  },
  {
    id: 'alumni-5',
    name: 'Alumni Profile 05',
    initials: 'AE',
    batch: 'Batch Year · Update Here',
    field: 'Agriculture & Enterprise',
    role: 'Agri-Entrepreneur / Small Business Leader',
    location: 'Pirtand Block, Giridih',
    story:
      'Reserved profile space celebrating alumni building livelihoods in modern agriculture, local trade, or community enterprise within Giridih district and beyond.',
    isPlaceholder: true,
  },
  {
    id: 'alumni-6',
    name: 'Alumni Profile 06',
    initials: 'ED',
    batch: 'Batch Year · Update Here',
    field: 'Education',
    role: 'Higher Education Scholar / Researcher',
    location: 'Ranchi / Outside State',
    story:
      'Reserved profile space for a GMS Chirki alumna or alumnus pursuing postgraduate studies or academic research, inspiring younger students—especially girls—to aim high.',
    isPlaceholder: true,
  },
];

export const NAV_ITEMS: Array<{id: PageId; label: string; fullLabel: string}> = [
  {id: 'about', label: 'About', fullLabel: 'About & Legacy'},
  {id: 'academics', label: 'Academics', fullLabel: 'Academics & School Data'},
  {id: 'facilities', label: 'Facilities', fullLabel: 'Facilities & Infrastructure'},
  {id: 'events', label: 'Events', fullLabel: 'Events & Awareness'},
  {id: 'alumni', label: 'Alumni', fullLabel: 'Alumni Showcase'},
];
