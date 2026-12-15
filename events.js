/* IIMT Tech Hub: all event data. Edit this file to add or update events.
   Dates are ISO with +05:30 (IST).
   start        : countdown target
   end          : after this moment the event moves to Past automatically
                  (use 23:59 of the event day if no end time is announced)
   registration : link, or null
   dateUnverified : true hides the countdown and the "Register Now" label
   poster       : image path, or null for a generated placeholder
   categories   : workshop | hackathon | ai | community | fest            */

const FEST = {
  themes: [
    ["🏙️","Smart Cities & Infrastructure"],["🌱","Sustainable Development & Environment"],
    ["❤️","Health & Well-being"],["🌾","Agriculture & Rural Development"],
    ["🎓","Education & Skill Development"],["🤖","Digital Innovation & AI"]
  ],
  rules: [
    "Maximum 4 participants per team.",
    "Projects or prototypes must relate to one of the prescribed themes.",
    "Wear proper school or college uniform and carry a valid ID card."
  ],
  submission: [
    "A prototype (working or non-working) should be completed.",
    "Software projects must use a sample dataset and demonstrate end-to-end working.",
    "All team members must actively take part in the demonstration and explanation."
  ],
  fees: [["IIMT University students","₹100"],["External Junior (school students)","₹200"],["External Senior (UG/PG students)","₹300"]],
  judging: ["Innovation & Uniqueness","Beneficial to Society","Economic Feasibility","Future Scope","Clarity of Concept"]
};

const EVENTS = [
  {
    id:"bharat-uday", featured:true,
    title:"Bharat Uday 3.0 – Innovation & Project Fest 2K26",
    categories:["fest"],
    start:"2026-12-09T09:30:00+05:30", end:"2026-12-09T23:59:59+05:30",
    date:"9 December 2026", time:"9:30 AM onwards",
    venue:"HM Ground, IIMT University, Meerut",
    organizer:"School of Engineering & Technology and School of Computer Science & Applications",
    short:"IIMT's innovation and project festival. नई सोच, नया आविष्कार – विकसित भारत का यही आधार!",
    description:"Innovate Today, Impact Tomorrow. Teams present a prototype built around one of six themes: "+FEST.themes.map(t=>t[1]).join(", ")+".",
    eligibility:"IIMT University students, external school students (Junior) and external UG/PG students (Senior). Teams of up to 4.",
    benefits:["Attractive prizes to be won."],
    extra:{ "Fees per team":FEST.fees.map(f=>f.join(": ")), "Rules":[...FEST.rules,...FEST.submission] },
    poster:"assets/bharat-uday.jpg",
    registration:"https://docs.google.com/forms/d/e/1FAIpQLSczUvYj2XMhwq_0mlfjegZ3gGEH5-2IcXfpHgDfaMvWAvbopg/viewform"
  },
  {
    id:"adaption",
    title:"Build with Adaption – A Deep Dive into Adaption APIs, Models & Project Building",
    categories:["workshop","ai","community"],
    start:"2026-12-06T22:00:00+05:30", end:"2026-12-06T23:59:59+05:30",
    date:"6 December 2026", time:"10:00 PM IST", venue:"Online",
    organizer:"Adaption, in community collaboration with Google Student Ambassador India and GDG On Campus IIMT Meerut",
    short:"Online workshop on Adaption's APIs, models and project building.",
    description:"A deep dive into Adaption APIs, models and project building. Speaker: Bargav Jagatha, Member of Technical Staff, Adaption.",
    eligibility:"Not specified in the announcement.",
    benefits:["$500 Adaption Credits for every participant.","$100 cash prize for the best project.","Official Adaption certificate upon project submission."],
    poster:"assets/adaption.jpg",
    registration:"https://forms.gle/Fekw7sozDqaqC2XB6",
    secondary:{label:"Create Adaption account",url:"https://adaptionlabs.ai/app/auth/referral?ref=gdg"}
  },
  {
    id:"ojt",
    title:"Launch Your Career Journey – OJT Career Guidance & Workshop",
    categories:["workshop"],
    start:"2026-12-05T19:00:00+05:30", end:"2026-12-05T20:00:00+05:30",
    date:"5 December 2026 (Saturday)", time:"7:00 PM – 8:00 PM IST", venue:"Virtual, live on Zoom",
    organizer:"Food Computing Academy in collaboration with IIMT University, Meerut",
    short:"One-hour virtual session on real-world experience, placements and resumes.",
    description:"A one-hour virtual session to help students understand real-world experience, placements, employer expectations and resume building.",
    eligibility:"Not specified in the announcement.",
    benefits:["Guidance on real-world experience and placements.","Insight into employer expectations and resume building."],
    poster:null, registration:"https://luma.com/vpmx0nin"
  },
  {
    id:"git-together",
    title:"Git Together – From Zero to Your First Repository",
    categories:["workshop","community"],
    start:"2026-12-04T14:00:00+05:30", end:"2026-12-07T23:59:59+05:30",
    dateUnverified:true,
    date:"To be verified: 4 or 7 December 2026", time:"2:00 PM",
    venue:"IIMT University, Meerut (offline)",
    organizer:"GDG On Campus – IIMT, Meerut",
    short:"Hands-on offline introduction to Git and GitHub.",
    description:"A hands-on GitHub introductory session. The poster says 4 December 2026, while the detailed announcement says 7 December 2026. Confirm the date with the organiser.",
    eligibility:"Not specified in the announcement.",
    benefits:["No prizes announced."],
    extra:{"Topics":["Introduction to Git and GitHub","Version Control Systems","Git vs GitHub","Repositories","Commits, branches and merging","Git commands","Fork, Clone, Push, Pull and Pull Requests","README.md","Uploading projects from VS Code to GitHub"]},
    poster:"assets/git-together.jpg", registration:"https://luma.com/8j3hk14t"
  },
  {
    id:"cloud",
    title:"Google Cloud Learn with Communities",
    categories:["ai","community"],
    start:"2026-10-01T00:00:00+05:30", end:"2026-10-31T23:59:59+05:30",
    date:"October 2026 campaign", time:"Registration deadline: 31 October 2026", venue:"Not specified",
    organizer:"GDG On Campus IIMTU",
    short:"Cloud, Data and AI learning with Google Skills badges.",
    description:"A Cloud, Data and AI learning campaign built around Google Skills badges. Requirements: a new Google Skills account, a public profile, organiser set to “GDG on Campus Organizer”, and a mandatory referral code. The referral code is awaiting verification, so it is not listed here.",
    eligibility:"New Google Skills account with a public profile; referral code mandatory.",
    benefits:["5 Skill Badges: official branded water bottle.","10 Skill Badges: exclusive Developer Kit + T-Shirt."],
    poster:null, registration:null
  },
  {
    id:"ibm-z",
    title:"IBM Z Day 2026 – India Watch Party",
    categories:["community"],
    start:"2026-11-19T11:00:00+05:30", end:"2026-11-19T16:00:00+05:30",
    date:"19 November 2026", time:"11 AM – 4 PM IST", venue:"Gurugram",
    organizer:"Not specified",
    short:"India watch party for IBM Z Day 2026.",
    description:"IBM Z Day 2026 India Watch Party, featuring 300+ industry speakers and 7 technical tracks.",
    eligibility:"Not specified in the announcement.",
    benefits:["5 Industry Badges.","Exclusive 9-Piece Kit."],
    poster:null, registration:"https://clubos.asia/event/ibm-z-day-watch-party-india?ref=codewithtechno-fxwkv"
  },
  {
    id:"quizoff",
    title:"Devengers – ChatGPT AI QuizOff",
    categories:["ai"],
    start:"2026-11-21T19:00:00+05:30", end:"2026-11-21T21:00:00+05:30",
    date:"21 November 2026", time:"7 PM – 9 PM IST", venue:"Online on Unstop",
    organizer:"Devengers",
    short:"Think Fast. Prompt Smarter. Win Big! ₹23,000 prize pool.",
    description:"Think Fast. Prompt Smarter. Win Big! A quiz of 10 MCQs in 10 minutes.",
    eligibility:"Not specified in the announcement.",
    benefits:["₹23,000 prize pool.","Goodies, trophies and medals.",".xyz domains for the Top 50 participants.","Certificate of Achievement for the Top 100 participants.","Participation certificates for all participants."],
    poster:"assets/quizoff.jpg", registration:"https://unstop.com/o/zftvex1"
  }
];
