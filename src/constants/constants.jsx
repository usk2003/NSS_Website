import {
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaFacebookF,
} from "react-icons/fa";
import nssLogo from "../assets/logos/nss-logo.png";
import vnrvjietLogo from "../assets/logos/vnrvjiet-logo.png";
/* =========================
   EXPLORE SECTION ITEMS
========================= */
export const exploreItems = [
  {
    title: "History",
    desc: "Discover the evolution and legacy of NSS VNRVJIET.",
    color: "#31468e",
    path: "/history",
  },
  {
    title: "Team",
    desc: "Meet the faculty leaders and student volunteers behind NSS.",
    color: "#812a23",
    path: "/team",
  },
  {
    title: "Events",
    desc: "Explore all NSS events conducted throughout the year.",
    color: "#31468e",
    path: "/events",
  },
  {
    title: "Gallery",
    desc: "View photos from NSS drives, outreach programs, and events.",
    color: "#812a23",
    path: "/gallery",
  },
  {
    title: "Domains",
    desc: "Understand our seven domains that drive NSS activities.",
    color: "#31468e",
    path: "/domains",
  },
  {
    title: "Social Media",
    desc: "Connect with NSS VNRVJIET across all social platforms.",
    color: "#812a23",
    path: "/socials",
  },
];

/* =========================
   SOCIAL MEDIA LINKS
========================= */
export const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://instagram.com/nss_vnrvjiet",
    color: "#E1306C",
  },
  {
    name: "YouTube",
    icon: FaYoutube,
    url: "https://youtube.com",
    color: "#FF0000",
  },
  {
    name: "Twitter",
    icon: FaTwitter,
    url: "https://twitter.com",
    color: "#1DA1F2",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    url: "https://facebook.com",
    color: "#1877F2",
  },
];
/* =========================
   ABOUT – MISSION POINTS
========================= */
export const missionPoints = [
  {
    title: "Community Development",
    text: "Actively engage in sustainable projects that uplift local communities and address real needs.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
      />
    ),
  },
  {
    title: "Student Growth",
    text: "Foster leadership, teamwork, empathy, and social responsibility through hands-on service experiences.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
      />
    ),
  },
  {
    title: "Bridge Academia & Society",
    text: "Connect academic learning with real-world problems to create meaningful social impact.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
      />
    ),
  },
];

/* =========================
   ABOUT – CORE VALUES
========================= */
export const coreValues = [
  {
    title: "Selfless Service",
    text: "Helping others without expecting anything in return, embodying the spirit of 'Not Me But You'.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    ),
  },
  {
    title: "Community First",
    text: "Working toward the greater good, placing community needs at the center of our initiatives.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0"
      />
    ),
  },
  {
    title: "Integrity",
    text: "Maintaining honesty, transparency, and ethical standards in all our actions.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944"
      />
    ),
  },
  {
    title: "Innovation",
    text: "Finding creative solutions to address social challenges and make lasting impact.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M12 3v1m6.364 1.636l-.707.707M21 12h-1"
      />
    ),
  },
];

/* =========================
   LOGOS
========================= */
export const logos = {
  nss: nssLogo,
  vnrvjiet : vnrvjietLogo,
};


/* =========================
   NSS LOGO DETAILS
========================= */
export const nssLogoInfo = {
  title: "About NSS Logo",
  description: [
    "The NSS logo is inspired by the chariot wheel of the Konark Sun Temple in Odisha.",
    "The wheel has eight spokes representing the 24 hours of a day, symbolizing continuous service.",
  ],
  symbolism: [
    {
      color: "Red",
      meaning: "Represents the energy, enthusiasm, and high spirit of NSS volunteers.",
    },
    {
      color: "Navy Blue",
      meaning:
        "Represents the vast universe, symbolizing the welfare of humanity as a whole.",
    },
  ],
};

/* =========================
   NSS MOTTOS
========================= */
export const nssMottos = {
  national: {
    title: "NSS Motto",
    motto: "Not Me But You",
    description:
      "The motto reflects the spirit of democratic living and emphasizes that individual welfare is dependent on societal welfare.",
  },
  vnrvjiet: {
    title: "NSS VNRVJIET Motto",
    motto: "Personality Development through Community Service",
    description:
      "Through community service, students develop leadership, empathy, discipline, and social responsibility.",
  },
};
