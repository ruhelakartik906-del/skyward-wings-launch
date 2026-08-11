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
    slug: "air-hostess-cabin-crew",
    index: "01",
    title: "Diploma in Air Hostess & Cabin Crew Services",
    shortTitle: "Cabin Crew",
    duration: "12 Months",
    ageRange: "18–27 Years",
    gender: "Male & Female",
    description:
      "Prepare for professional cabin crew roles through training focused on passenger service, safety procedures, communication, grooming and onboard professionalism.",
    overview:
      "This program prepares aspiring cabin crew professionals for the realities of onboard service. Training covers passenger handling, in-flight service standards, safety awareness, emergency procedures, grooming, personality development and the communication skills expected in a customer-facing aviation role.",
    whoShouldJoin: [
      "Students who have completed or are pursuing 10+2",
      "Candidates who enjoy working with people and travelling",
      "Aspirants who want a professional, customer-facing career",
      "Students who want to build confidence and presentation skills",
    ],
    skills: [
      "Passenger service and hospitality",
      "In-flight safety awareness",
      "Grooming and personal presentation",
      "Spoken English and communication",
      "Teamwork under pressure",
      "Professional etiquette",
    ],
    careers: [
      "Cabin Crew",
      "In-Flight Services",
      "Airport Customer Service",
      "Hospitality and Guest Services",
      "Corporate Front Office",
    ],
    trainingApproach: [
      "Classroom sessions with audio-visual teaching aids",
      "Practical grooming and personality development modules",
      "Mock interview and group discussion practice",
      "Continuous skill assessment",
    ],
    practicalExposure: [
      "Service simulation and role-play sessions",
      "Airport visits",
      "Swimming classes",
      "Flying experience",
    ],
    highlights: [
      "Experienced instructors",
      "Communication and personality focus",
      "Interview preparation support",
      "Dedicated placement cell",
    ],
    faq: [
      {
        q: "What is the duration of the course?",
        a: "The program runs for 12 months, combining theory sessions with practical and personality development training.",
      },
      {
        q: "Can male students apply?",
        a: "Yes. The program is open to both male and female candidates within the specified age range.",
      },
      {
        q: "Do I need a specific academic background?",
        a: "The program is designed for students who have completed or are pursuing 10+2. Students with higher qualifications may also apply.",
      },
      {
        q: "Is English mandatory?",
        a: "Comfortable spoken English helps in customer-facing roles. Communication training is part of the program.",
      },
    ],
  },
  {
    slug: "airport-management-ground-services",
    index: "02",
    title: "Diploma in Airport Management & Ground Services",
    shortTitle: "Airport Management",
    duration: "6–12 Months",
    ageRange: "18–27 Years",
    gender: "Male & Female",
    description:
      "Learn the fundamentals of airport ground operations including passenger assistance, check-in, baggage handling, boarding procedures and customer service.",
    overview:
      "This program introduces students to the day-to-day working of an airport. Modules cover passenger handling at check-in, baggage and boarding procedures, terminal coordination, documentation basics and the service standards that ground staff are expected to maintain.",
    whoShouldJoin: [
      "Students interested in airport and ground operations",
      "Candidates who prefer structured, process-driven work",
      "Students who have completed or are pursuing 10+2",
      "Aspirants looking for customer-facing airport roles",
    ],
    skills: [
      "Check-in and boarding procedures",
      "Baggage handling awareness",
      "Passenger assistance",
      "Coordination and reporting",
      "Customer service communication",
      "Professional conduct",
    ],
    careers: [
      "Airport Ground Staff",
      "Check-in Executive",
      "Passenger Service Agent",
      "Airport Operations Support",
      "Customer Service Executive",
    ],
    trainingApproach: [
      "Concept-led classroom teaching",
      "Process walkthroughs and role-play",
      "Situational customer-handling practice",
      "Regular assessment and feedback",
    ],
    practicalExposure: [
      "Airport visits",
      "Counter and boarding simulations",
      "Grooming and presentation sessions",
    ],
    highlights: [
      "Operations-focused curriculum",
      "Flexible 6–12 month duration",
      "Practical industry exposure",
      "Dedicated placement cell",
    ],
    faq: [
      {
        q: "How long is the program?",
        a: "The program is offered in a 6 to 12 month format depending on the selected batch and admission intake.",
      },
      {
        q: "Does this course include customer service training?",
        a: "Yes. Customer service and communication are core parts of the curriculum.",
      },
      {
        q: "Are airport visits included?",
        a: "Airport visits are part of the practical exposure planned for students, subject to availability.",
      },
    ],
  },
  {
    slug: "hospitality-management",
    index: "03",
    title: "Diploma in Hospitality Management",
    shortTitle: "Hospitality Management",
    duration: "6–12 Months",
    ageRange: "17–26 Years",
    gender: "Male & Female",
    description:
      "Develop practical knowledge of hospitality operations, customer service, tourism, restaurant and hotel management.",
    overview:
      "This program builds a working understanding of the hospitality industry. Students learn guest handling, front office basics, food and beverage service fundamentals, tourism awareness and the service culture that hotels and restaurants operate on.",
    whoShouldJoin: [
      "Students interested in hotels, restaurants and tourism",
      "Candidates who enjoy guest interaction",
      "Students who have completed or are pursuing 10+2",
      "Aspirants seeking service-industry careers",
    ],
    skills: [
      "Guest service and handling",
      "Front office fundamentals",
      "Food and beverage service basics",
      "Tourism awareness",
      "Team coordination",
      "Professional grooming",
    ],
    careers: [
      "Hotel Front Office",
      "Guest Relations",
      "Food & Beverage Service",
      "Tourism and Travel Desk",
      "Customer Service",
    ],
    trainingApproach: [
      "Classroom teaching with audio-visual aids",
      "Service role-play and practice sessions",
      "Soft-skills and etiquette modules",
      "Periodic evaluation",
    ],
    practicalExposure: [
      "Service simulation exercises",
      "Guest-handling scenarios",
      "Grooming and personality sessions",
    ],
    highlights: [
      "Service-first curriculum",
      "Experienced instructors",
      "Practical, activity-based learning",
      "Dedicated placement cell",
    ],
    faq: [
      {
        q: "Is prior experience required?",
        a: "No prior experience is required. The program starts with fundamentals.",
      },
      {
        q: "What age group can apply?",
        a: "The program is designed for candidates aged 17 to 26 years, male and female.",
      },
      {
        q: "Does it cover tourism?",
        a: "Yes, tourism awareness is included alongside hotel and restaurant operations.",
      },
    ],
  },
  {
    slug: "retail-management",
    index: "04",
    title: "Diploma in Retail Management",
    shortTitle: "Retail Management",
    duration: "6–12 Months",
    ageRange: "17–26 Years",
    gender: "Male & Female",
    description:
      "Learn retail operations, customer service, inventory management, sales strategy and store management.",
    overview:
      "This program covers how modern retail works, from the shop floor to store management. Students study customer handling, sales approach, merchandising basics, inventory practices and the operational discipline required in organised retail environments.",
    whoShouldJoin: [
      "Students interested in retail and sales careers",
      "Candidates who enjoy customer interaction",
      "Students who have completed or are pursuing 10+2",
      "Aspirants who want practical business exposure",
    ],
    skills: [
      "Customer handling and sales",
      "Store operations",
      "Inventory management basics",
      "Merchandising awareness",
      "Communication and persuasion",
      "Team supervision fundamentals",
    ],
    careers: [
      "Retail Sales Executive",
      "Store Operations",
      "Customer Experience Executive",
      "Inventory Assistant",
      "Retail Supervisor",
    ],
    trainingApproach: [
      "Concept and case-based classroom teaching",
      "Sales role-play sessions",
      "Customer scenario practice",
      "Continuous assessment",
    ],
    practicalExposure: [
      "Store operation simulations",
      "Sales pitch practice",
      "Grooming and presentation sessions",
    ],
    highlights: [
      "Practical retail curriculum",
      "Flexible 6–12 month duration",
      "Communication-focused training",
      "Dedicated placement cell",
    ],
    faq: [
      {
        q: "Is this course only about sales?",
        a: "No. It covers store operations, inventory, customer experience and sales together.",
      },
      {
        q: "How long is the program?",
        a: "It runs for 6 to 12 months depending on the selected batch and admission intake.",
      },
      {
        q: "Can I apply while pursuing 10+2?",
        a: "Yes, students currently pursuing 10+2 may apply. Contact the admission team for details.",
      },
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
