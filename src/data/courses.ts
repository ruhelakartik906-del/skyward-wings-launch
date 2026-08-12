export type Course = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  duration: string;
  ageRange: string;
  gender: string;
  description: string;
  overview: string;
  whoShouldJoin: string[];
  skills: string[];
  careers: string[];
  trainingApproach: string[];
  practicalExposure: string[];
  highlights: string[];
  faq: { q: string; a: string }[];
};

export const courses: Course[] = [
  {
    slug: "cabin-crew",
    index: "01",
    title: "Cabin Crew Course",
    shortTitle: "Cabin Crew",
    duration: "6–12 Months",
    ageRange: "18–27 Years",
    gender: "Male & Female",
    description:
      "Become a professional Air Hostess or Flight Steward with comprehensive aviation training.",
    overview:
      "The Cabin Crew Course prepares students for onboard airline careers through grooming, passenger handling, aviation communication, emergency procedures and service excellence — supported by mock interviews and personality development.",
    whoShouldJoin: [
      "Students who have completed 10+2 or graduation",
      "Aspirants who want to work as Air Hostess or Flight Steward",
      "Candidates who enjoy travel and people-facing work",
      "Students who want to build confidence and presentation skills",
    ],
    skills: [
      "Cabin crew grooming",
      "Passenger handling",
      "Aviation communication",
      "Emergency procedures",
      "First aid basics",
      "Customer service excellence",
      "Safety demonstration",
      "Personality development",
    ],
    careers: [
      "Air Hostess",
      "Flight Steward",
      "Cabin Crew",
      "Customer Service Executive",
      "VIP Lounge Executive",
    ],
    trainingApproach: [
      "Smart digital classroom sessions",
      "Grooming and personality development modules",
      "Airline mock interviews and group discussions",
      "Continuous skill assessment",
    ],
    practicalExposure: [
      "Practical training sessions",
      "Airport visits",
      "Swimming classes",
      "Fly in the Sky experience",
    ],
    highlights: [
      "Industry experienced trainers",
      "Interview preparation",
      "Airline mock interviews",
      "100% Job Assistance",
    ],
    faq: [
      {
        q: "Who can apply for the Cabin Crew Course?",
        a: "Students who have completed 10+2 (12th Pass) or graduation can apply, subject to course requirements.",
      },
      {
        q: "Can male students apply?",
        a: "Yes. The course is open to both male and female candidates who wish to work as cabin crew or flight stewards.",
      },
      {
        q: "Do you conduct mock interviews?",
        a: "Yes. Airline mock interviews, group discussions and interview preparation are part of the training.",
      },
    ],
  },
  {
    slug: "airport-ground-staff",
    index: "02",
    title: "Airport Ground Staff Training",
    shortTitle: "Ground Staff",
    duration: "6–12 Months",
    ageRange: "18–27 Years",
    gender: "Male & Female",
    description:
      "Prepare for exciting careers at airports with practical and professional training.",
    overview:
      "This program covers the working of an airport terminal — check-in, boarding, baggage handling, security awareness and customer service — combined with communication, computer basics, grooming and interview skills.",
    whoShouldJoin: [
      "Students interested in airport operations",
      "Candidates who prefer structured, process-driven work",
      "Students who have completed 10+2 or graduation",
      "Aspirants looking for customer-facing airport roles",
    ],
    skills: [
      "Airport operations",
      "Passenger check-in",
      "Boarding procedures",
      "Baggage handling",
      "Customer service",
      "Airport security awareness",
      "Communication skills",
      "Computer basics",
      "Grooming and etiquette",
    ],
    careers: [
      "Ground Staff",
      "Customer Service Agent",
      "Check-in Executive",
      "Boarding Gate Executive",
      "Airport Operations Executive",
    ],
    trainingApproach: [
      "Concept-led smart classroom teaching",
      "Process walkthroughs and role-play",
      "Situational passenger-handling practice",
      "Regular assessment and feedback",
    ],
    practicalExposure: [
      "Airport visits and live exposure",
      "Check-in and boarding simulations",
      "Mock interviews and group discussions",
    ],
    highlights: [
      "Operations-focused curriculum",
      "Industry experienced trainers",
      "Interview skills training",
      "100% Job Assistance",
    ],
    faq: [
      {
        q: "What is the eligibility for ground staff training?",
        a: "Students who have completed 10+2 (12th Pass) or graduation are eligible to apply.",
      },
      {
        q: "Are airport visits included?",
        a: "Yes. Airport visits and live exposure are an important part of this program.",
      },
      {
        q: "Is computer training included?",
        a: "Yes. Computer basics used in airport check-in and reporting are covered.",
      },
    ],
  },
  {
    slug: "hospitality-cargo-management",
    index: "03",
    title: "Hospitality & Cargo Management",
    shortTitle: "Hospitality & Cargo",
    duration: "6–12 Months",
    ageRange: "17–27 Years",
    gender: "Male & Female",
    description: "Build a rewarding career in hospitality, logistics and cargo management.",
    overview:
      "This program combines hospitality and hotel operations with cargo documentation, logistics and warehouse operations — supported by customer relations, soft skills and professional grooming training.",
    whoShouldJoin: [
      "Students interested in hotels, logistics and cargo",
      "Candidates who enjoy guest interaction",
      "Students who have completed 10+2 or graduation",
      "Aspirants seeking service and logistics careers",
    ],
    skills: [
      "Hospitality management",
      "Hotel operations",
      "Cargo documentation",
      "Logistics management",
      "Customer relations",
      "Warehouse operations",
      "Cargo safety",
      "Soft skills",
      "Professional grooming",
    ],
    careers: [
      "Hotel Executive",
      "Cargo Executive",
      "Logistics Coordinator",
      "Guest Relations Executive",
      "Warehouse Executive",
    ],
    trainingApproach: [
      "Smart classroom teaching with practical cases",
      "Service and documentation role-play",
      "Soft-skills and etiquette modules",
      "Periodic evaluation",
    ],
    practicalExposure: [
      "Hospitality service simulations",
      "Cargo documentation practice",
      "Industry workshops and mock interviews",
    ],
    highlights: [
      "Two industries in one program",
      "Industry experienced trainers",
      "Practical, activity-based learning",
      "100% Job Assistance",
    ],
    faq: [
      {
        q: "Is prior experience required?",
        a: "No prior experience is required. The program starts with fundamentals.",
      },
      {
        q: "Does this course cover cargo work?",
        a: "Yes. Cargo documentation, logistics, warehouse operations and cargo safety are included.",
      },
      {
        q: "Do you provide placement assistance?",
        a: "Yes, we provide 100% Job Assistance after successful course completion.",
      },
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
