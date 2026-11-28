import {
  IconBriefcase,
  IconMapPin,
  IconRecharging,
  IconSearch,
} from "@tabler/icons-react";

 const searchFields = [
  {
    title: "Job Title",
    icon: IconSearch,
    options: [
      "Designer",
      "Developer",
      "Product Manager",
      "Marketing Specialist",
      "Data Analyst",
      "Sales Executive",
      "Content Writer",
      "Customer Support",
    ],
  },
  {
    title: "Location",
    icon: IconMapPin,
    options: [
      "Delhi",
      "New York",
      "San Francisco",
      "London",
      "Berlin",
      "Tokyo",
      "Sydney",
      "Toronto",
    ],
  },
  {
    title: "Skills",
    icon: IconRecharging,
    options: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Angular",
      "Node.js",
      "Python",
      "Java",
      "Ruby",
      "PHP",
      "SQL",
      "MongoDB",
      "PostgreSQL",
      "Git",
      "API Development",
      "Testing and Debugging",
      "Agile Methodologies",
      "DevOps",
      "AWS",
      "Azure",
      "Google Cloud",
    ],
  },
];

 const talents = [
  {
    name: "Jarrod Wood",
    role: "Software Engineer",
    company: "Google",
    topSkills: ["React", "SpringBoot", "MongoDB"],
    about:
      "As a Software Engineer at Google, I specialize in building scalable and high-performance applications. My expertise lies in integrating front-end and back-end technologies to deliver seamless user experiences. With a strong foundation in React and SpringBoot, and a focus on MongoDB for database solutions, I am passionate about leveraging the latest technologies to solve complex problems and drive innovation.",
    expectedCtc: "₹48 - 60LPA",
    location: "New York, United States",
    image: "avtar",
  },
  {
    name: "Robert Downey",
    role: "Data Analyst",
    company: "Amazon",
    topSkills: ["Python", "SQL", "Tableau"],
    about:
      "As a Data Analyst at Amazon, I specialize in transforming raw data into actionable insights to drive business decisions. With expertise in Python, SQL, and advanced data visualization tools, I uncover trends, optimize processes, and contribute to data-driven strategies that enhance performance and customer satisfaction.",
    expectedCtc: "₹55 - 70LPA",
    location: "Austin, United States",
    image: "avtar1",
  },
  {
    name: "Helen Mirren",
    role: "Mobile App Developer",
    company: "Apple",
    topSkills: ["Swift", "iOS", "Xcode"],
    about:
      "As a Mobile App Developer at Apple, I specialize in creating intuitive and high-performance iOS applications. With expertise in Swift and Xcode, I design and develop apps that offer seamless user experiences and maintain high performance standards.",
    expectedCtc: "₹50 - 65LPA",
    location: "Cupertino, United States",
    image: "avtar2",
  },
  {
    name: "George Lucas",
    role: "Cybersecurity Analyst",
    company: "Cisco",
    topSkills: ["Penetration Testing", "Network Security"],
    about:
      "As a Cybersecurity Analyst at Cisco, I focus on safeguarding organizations from cyber threats through proactive security measures. My skills in penetration testing, network security, and ethical hacking enable me to identify vulnerabilities and implement effective countermeasures.",
    expectedCtc: "₹60 - 75LPA",
    location: "San Jose, United States",
    image: "avtar4",
  },
  {
    name: "Sterio",
    role: "Network Engineer",
    company: "Cisco",
    topSkills: ["Penetration Testing", "Network Security","operating system","hello world"],
    about:
      "As a Cybersecurity Analyst at Cisco, I focus on safeguarding organizations from cyber threats through proactive security measures. My skills in penetration testing, network security, and ethical hacking enable me to identify vulnerabilities and implement effective countermeasures.",
    expectedCtc: "₹60 - 55LPA",
    location: "San Jose, United States",
    image: "avtar3",
  },
  {
    name: "mario",
    role: "Tester",
    company: "lala company",
    topSkills: ["Penetration Testing", "Network Security","computer network","problem solver"],
    about:
      "As a Cybersecurity Analyst at Cisco, I focus on safeguarding organizations from cyber threats through proactive security measures. My skills in penetration testing, network security, and ethical hacking enable me to identify vulnerabilities and implement effective countermeasures.",
    expectedCtc: "₹10 - 20LPA",
    location: "San Jose, United States",
    image: "avatar",
  },
];

 const profile = {
  name: "Jarrod Wood",
  role: "Software Engineer",
  company: "Google",
  location: "New York, United States",
  about:
    "As a Software Engineer at Google, I specialize in building scalable and high-performance applications. My expertise lies in integrating front-end and back-end technologies to deliver seamless user experiences. With a strong foundation in React and SpringBoot, and a focus on MongoDB for database solutions, I am passionate about leveraging modern tools to build reliable web products.",
  skills: [
    "React",
    "SpringBoot",
    "MongoDB",
    "HTML",
    "CSS",
    "JavaScript",
    "Node.js",
    "Express",
    "MySQL",
    "Python",
    "Django",
    "Figma",
    "Sketch",
    "Docker",
    "AWS",
  ],
  experience: [
    {
      title: "Software Engineer III",
      company: "Google",
      location: "New York, United States",
      startDate: "Apr 2022",
      endDate: "Present",
      description:
        "As a Software Engineer at Google, I am responsible for designing, developing, and maintaining scalable software solutions that enhance user experience and improve operational efficiency. My role involves collaborating with cross-functional teams to define project requirements, develop technical specifications, and implement robust applications.",
    },
    {
      title: "Software Engineer",
      company: "Microsoft",
      location: "Redmond, Washington, United States",
      startDate: "Jun 2020",
      endDate: "Mar 2022",
      description:
        "At Microsoft, I worked on developing and optimizing cloud-based applications, focusing on enhancing performance and scalability. I collaborated with product managers and designers to create innovative features that improved user engagement, wrote clean code, and participated in regular code reviews.",
    },
  ],
  certifications: [
    {
      name: "Google Professional Cloud Architect",
      issuer: "Google",
      issueDate: "Aug 2023",
      certificateId: "CB72982GG",
    },
    {
      name: "Microsoft Certified: Azure Solutions Architect Expert",
      issuer: "Microsoft",
      issueDate: "May 2022",
      certificateId: "MS12345AZ",
    },
  ],
};

export {searchFields , talents ,profile };