import { IconBriefcase, IconMapPin, IconRecharging, IconSearch } from "@tabler/icons-react";

 const dropdownData = [
  {
    title: "Job Title",
    icon: IconSearch,
    options: [
      'Designer',
      'Developer',
      'Product Manager',
      'Marketing Specialist',
      'Data Analyst',
      'Sales Executive',
      'Content Writer',
      'Customer Support',
    ],
  },
  {
    title: "Location",
    icon: IconMapPin,
    options: [
      'Delhi',
      'New York',
      'San Francisco',
      'London',
      'Berlin',
      'Tokyo',
      'Sydney',
      'Toronto',
    ],
  },
  {
    title: "Experience",
    icon: IconBriefcase,
    options: ['Entry Level', 'Intermediate', 'Expert'],
  },
  {
    title: "Job Type",
    icon: IconRecharging,
    options: ['Full Time', 'Part Time', 'Contract', 'Freelance', 'Internship'],
  },
];

const jobList = [
  {
    jobTitle: "Product Designer",
    company: "Meta",
    applicants: 25,
    experience: "Entry Level",
    jobType: "Full-Time",
    location: "New York",
    package: "32 LPA",
    postedDaysAgo: 12,
    description:
      "Meta is seeking a Product Designer to join our team. You will be responsible for designing user interfaces, prototyping interactions, and collaborating with cross-functional teams to build innovative web and mobile experiences.",
  },
  {
    jobTitle: "Product Designer",
    company: "Adobe",
    applicants: 19,
    experience: "Expert",
    jobType: "Part-Time",
    location: "Toronto",
    package: "33 LPA",
    postedDaysAgo: 22,
    description:
      "Adobe is seeking a part-time Product Designer to help us enhance our user experience. You will work closely with our team to design features that make our platform more engaging and user-friendly. This role is perfect for experienced designers looking for flexible work hours.",
  },
  {
    jobTitle: "Backend Developer",
    company: "Google",
    applicants: 21,
    experience: "Entry Level",
    jobType: "Full-Time",
    location: "Bangalore",
    package: "38 LPA",
    postedDaysAgo: 8,
    description:
      "Google is hiring a Backend Developer to join our team in Bangalore. You'll be responsible for developing scalable backend systems that power our services. This role requires strong problem-solving skills and a passion for engineering excellence.",
  },
  {
    jobTitle: "SMM Manager",
    company: "Spotify",
    applicants: 73,
    experience: "Intermediate",
    jobType: "Full-Time",
    location: "Delhi",
    package: "34 LPA",
    postedDaysAgo: 8,
    description:
      "Spotify is looking for an SMM Manager to lead our social media marketing efforts in Delhi. You will create and manage campaigns to promote our music streaming service, engage with our audience, and drive growth. This role is ideal for creative marketers with a passion for music.",
  },
  {
    jobTitle: "Frontend Developer",
    company: "Amazon",
    applicants: 50,
    experience: "Intermediate",
    jobType: "Full-Time",
    location: "Seattle",
    package: "36 LPA",
    postedDaysAgo: 10,
    description:
      "Amazon is looking for a Frontend Developer to build and maintain our customer-facing applications. You will work with a dynamic team to create seamless and responsive web applications.",
  },
  {
    jobTitle: "iOS Developer",
    company: "Apple",
    applicants: 30,
    experience: "Expert",
    jobType: "Full-Time",
    location: "Cupertino",
    package: "42 LPA",
    postedDaysAgo: 7,
    description:
      "Apple is seeking an iOS Developer to join our team in Cupertino. You will work on developing cutting-edge applications for iOS devices, ensuring high performance and an exceptional user experience.",
  },
  {
  jobTitle: "Senior Frontend Engineer",
  company: "Netflix",
  applicants: 45,
  experience: "Expert",
  jobType: "Full-Time",
  location: "Los Gatos",
  package: "55 LPA",
  postedDaysAgo: 3,
  description:
    "Netflix is looking for a Senior Frontend Engineer to build intuitive, high-performance web experiences that delight millions of global members streaming entertainment daily.",
},
{
  jobTitle: "Software Engineer II",
  company: "Microsoft",
  applicants: 60,
  experience: "Intermediate",
  jobType: "Full-Time",
  location: "Redmond",
  package: "38 LPA",
  postedDaysAgo: 5,
  description:
    "Microsoft is hiring a Software Engineer II to join the Cloud & AI division, designing scalable microservices and developer tools running across Azure global infrastructure.",
} 
];

export { dropdownData, jobList };