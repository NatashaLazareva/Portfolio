 import {
  RiCodeFill,
  RiDatabase2Line,
  RiDownloadLine,
  RiEyeLine,
  RiGithubFill,
  RiGlobalLine,
  RiLinkedinBoxFill,
  RiMailLine,
  RiStackOverflowFill,
  RiTwitterXFill,
  RiTelegram2Line
} from "@remixicon/react";

export const socialLinks = [
  {
    id: 1,
    icon: RiLinkedinBoxFill,
    link: 'https://www.linkedin.com/in/natalia-lazareva-2b3237140',
  },
  {
    id: 5,
    icon: RiTelegram2Line,
    link: 'https://t.me/lazarevanatalia27',
  },
  // {
  //   id: 2,
  //   icon: RiGithubFill,
  //   link: '#',
  // },
  // {
  //   id: 3,
  //   icon: RiTwitterXFill,
  //   link: '#',
  // },
  // {
  //   id: 4,
  //   icon: RiStackOverflowFill,
  //   link: '#',
  // },
];

export const navItems = [
  {
    id: 1,
    label: "Home",
    href: "#",
  },
  {
    id: 2,
    label: "Experience",
    href: "#experience",
  },
  {
    id: 3,
    label: "Projects",
    href: "#projects",
  },
  {
    id: 4,
    label: "Contact Me",
    href: "#contact",
  },
];

export const heroBtns = [
  {
    id: 1,
    label: "View My Work",
    href: "#projects",
  },
  {
    id: 2,
    label: "Get In Touch",
    href: "#contact",
  },
  {
    id: 3,
    label: "Download Resume",
    href: "/images/resume_Natalia_Lazareva.pdf",
    isDownloadable: true,
  },
];

export const aboutItems = [
  {
    id: 1,
    icon: "/images/icon-1.svg",
    label: "React",
  },
  {
    id: 2,
    icon: "/images/icon-2.svg",
    label: "Next.js",
  },
  {
    id: 3,
    icon: "/images/icon-3.svg",
    label: "JavaScript",
  },
  {
    id: 4,
    icon: "/images/icon-4.svg",
    label: "jQuery",
  },
  {
    id: 8,
    icon: "/images/icon-8.svg",
    label: "MySQL",
  },
  {
    id: 5,
    icon: "/images/icon-5.svg",
    label: "Sass",
  },
  {
    id: 6,
    icon: "/images/icon-6.svg",
    label: "Tailwind",
  },
  {
    id: 7,
    icon: "/images/icon-7.svg",
    label: "Bootstrap",
  },
  {
    id: 9,
    icon: "/images/icon-9.svg",
    label: "Wordpress",
  },
  {
    id: 11,
    icon: "/images/icon-11.svg",
    label: "WooCommerce",
  },
  {
    id: 10,
    icon: "/images/icon-10.svg",
    label: "Node",
  },
  {
    id: 12,
    icon: "/images/icon-12.svg",
    label: "Vite",
  },
  {
    id: 14,
    icon: "/images/icon-14.svg",
    label: "Github",
  },
  {
    id: 13,
    icon: "/images/icon-13.svg",
    label: "ACF",
  },
  {
    id: 15,
    icon: "/images/icon-15.svg",
    label: "Gulp",
  },
  {
    id: 16,
    icon: "/images/icon-16.svg",
    label: "Gatsby",
  },
  {
    id: 17,
    icon: "/images/icon-17.svg",
    label: "Figma",
  },
];

export const timelineItems = [
  {
    id: 1,
    title: "Web Developer",
    company: "Freelance",
    responsibilies: "Custom Wordpress theme development using ACF, Headless WP & React websites development",
    time: "Jan 2020 - Present",
  },
  {
    id: 2,
    title: "Wordpress Developer",
    company: "SoftGroup",
    responsibilies: "Creating new PSD to Wordpress themes and customizing existing ones, creating plugins and widgets.",
    time: "Apr 2017 - Jan 2020",
  },
  {
    id: 3,
    title: "Web Developer",
    company: "Web-studio Nemistyle",
    responsibilies: "Creating HTML layout templates for CMS Joomla and Wordpress",
    time: "Otc 2016 - Dec 2016",
  },
];

export const projectsItems = [
  {
    id: 1,
    img: "/images/project1.jpg",
    title: "Modern School Website",
    text: "Custom WordPress site for a local school with news, events, and responsive design.",
    tags: ["Wordpress"],
    link: "https://basisburen.nl/",
    color: "#B8336A",
  },
  {
    id: 2,
    img: "/images/project2.jpg",
    title: "Resume Builder Platform — React App",
    text: "Simple and fast React platform for creating and exporting professional resumes.",
    tags: ["React", "Redux"],
    link: "https://app.resumeok.com/",
    color: "#09B78A",
  },
  {
    id: 3,
    img: "/images/project3.jpg",
    title: "Architect Portfolio — Minimalist WordPress Site",
    text: "Elegant and lightweight WordPress portfolio for an architect with smooth animations.",
    tags: ["Wordpress"],
    link: "https://vandenboomen-architecten.nl/",
    color: "#4B5374",
  },
  {
    id: 4,
    img: "/images/project4.jpg",
    title: "Camper Van Website",
    text: "Dynamic website for camper van selling with integrated React catalog system.",
    tags: ["React", "Wordpress"],
    link: "https://linderscampers.nl/",
    color: "#009CCC",
  },
  {
    id: 5,
    img: "/images/project5.jpg",
    title: "Educational Products Store",
    text: "Full-featured WooCommerce shop for selling educational and developmental products",
    tags: ["Wordpress", "WooCommerce"],
    link: "https://powerspel.nl/",
    color: "#5B686E",
  },
];