// Paths start inside public/assets. Leave a path empty for a decorative cover.
export const profile = {
  name: "Aleezah Ahmad", email: "ahmad.aleezah@gmail.com", sky: "sky.webp",
  intro: "I study robotics and AI at NYU. I build drones, draw characters and make games.",
  resume: "" // e.g. "resume.pdf"
}

// Add a path to src, or duplicate any entry inside images for another piece.
// For movies, use an MP4 or WebM file and optionally set thumbnail.
export const galleryData = [
  { title: "2D Art", images: [
    {title:"Illustration", src:"", alt:"", ratio:"4/5"},
    {title:"Sketchbook", src:"", alt:"", ratio:"5/4"}
  ]},
  { title: "Character Design", images: [
    {title:"Character sheet", src:"", alt:"", ratio:"5/4"},
    {title:"Expressions", src:"", alt:"", ratio:"1/1"}
  ]},
  { title: "2D Animation", images: [
    {title:"Animation clip", src:"", thumbnail:"", ratio:"16/9"},
    {title:"Storyboard", src:"", ratio:"4/3"}
  ]},
  { title: "3D Models", images: [
    {title:"Model render", src:"", ratio:"4/5"},
    {title:"Turntable", src:"", thumbnail:"", ratio:"1/1"}
  ]},
  { title: "3D Animation", images: [
    {title:"Animation reel", src:"", thumbnail:"", ratio:"16/9"},
    {title:"Motion study", src:"", ratio:"4/3"}
  ]}
]

export const projects = [
  {
    "id": "apna-farm",
    "title": "Apna Farm",
    "role": "Founder · 2022–present",
    "summary": "A nonprofit hydroponics initiative applying machine learning, sensor monitoring and IoT automation to crop growth in underserved communities.",
    "tools": [
      "Machine learning",
      "Sensors",
      "IoT",
      "Hydroponics"
    ],
    "work": "Founded the initiative and applied technology to monitor and optimize crop growth.",
    "process": "Integrate real-time sensor data with automated, AI-driven adjustments.",
    "result": "",
    "cover": "",
    "images": [],
    "link": ""
  },
  {
    "id": "game-development",
    "title": "Independent Game Development",
    "role": "Personal project · Ongoing",
    "summary": "A free-to-play game exploring social anxiety and mental health awareness through interactive storytelling.",
    "tools": [
      "Unity",
      "Unreal Engine",
      "Pixel art",
      "Animation",
      "Game programming"
    ],
    "work": "Developing the game and its interactive elements, artwork and animations.",
    "process": "Combine game programming, pixel art, animation and interactive design.",
    "result": "",
    "cover": "",
    "images": [],
    "link": ""
  },
  {
    "id": "uav-prototypes",
    "title": "UAV Design & Flight Testing",
    "role": "Krypto Labs · UAV development program · 2020–2021",
    "summary": "Built, programmed and flight-tested UAV prototypes designed for desert operating conditions.",
    "tools": [
      "UAVs",
      "Aerodynamics",
      "Embedded systems",
      "Flight testing"
    ],
    "work": "Built and programmed prototypes, evaluated aerodynamics, battery efficiency and flight stability.",
    "process": "Iterate on the prototype through build, programming, testing and flight performance evaluation.",
    "result": "Second place in a drone flight competition.",
    "cover": "",
    "images": [],
    "link": ""
  },
  {
    "id": "uav-systems",
    "title": "UAV Battery Monitoring",
    "role": "Lockheed Martin · Engineering intern · 2021",
    "summary": "Embedded algorithms and real-time sensor integration for UAV systems, supported by MATLAB flight simulations.",
    "tools": [
      "MATLAB",
      "Embedded systems",
      "UAVs",
      "Sensors"
    ],
    "work": "Developed an embedded battery-monitoring algorithm, programmed sensor integration, and collaborated on MATLAB flight simulations.",
    "process": "Use simulations to explore battery behavior and develop embedded monitoring and sensor logic.",
    "result": "",
    "cover": "",
    "images": [],
    "link": ""
  },
  {
    "id": "centmed",
    "title": "CENTMED Website & Digital Design",
    "role": "Website developer & social media manager · 2025–2026",
    "summary": "Website development, event graphics and digital content for CENTMED.",
    "tools": [
      "Web development",
      "Digital content",
      "Graphic design"
    ],
    "work": "Developed and maintained the website, created event posters and managed social media communications.",
    "process": "Maintain the website and create consistent visual content across digital channels.",
    "result": "",
    "cover": "",
    "images": [],
    "link": ""
  }
]