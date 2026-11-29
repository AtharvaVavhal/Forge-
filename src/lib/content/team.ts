export type TeamMember = {
  name: string;
  role: string;
  education: string;
  institution: string;
  focus: string;
  website?: string;
};

export const team: TeamMember[] = [
  {
    name: "Atharva Vavhal",
    role: "Founder · Software Engineer",
    education: "B.Tech. Computer Engineering (Software Engineering)",
    institution: "Vishwakarma Institute of Technology, Pune",
    focus: "Product · Engineering · Systems",
  },
  {
    name: "Atharva Jadhav",
    role: "Full-Stack Engineer",
    education: "B.Tech. Computer Engineering",
    institution: "Vishwakarma Institute of Technology, Pune",
    focus: "Frontend · Backend · Engineering",
  },
  {
    name: "Harshad Gat",
    role: "Co-Founder · Backend Engineer",
    education: "B.Tech. Computer Engineering",
    institution: "Pimpri Chinchwad College of Engineering, Pune",
    focus: "Backend · Engineering",
  },
  {
    name: "Shrikant salunkhe",
    role: "Head of Marketing",
    education: "B.Tech. Information Technology",
    institution: "PES Modern College of Engineering, Pune",
    focus: "Marketing · Growth",
  },
  {
    name: "Sharwari Patil",
    role: "Product Designer & Frontend Engineer",
    education: "B.Tech. Computer Engineering",
    institution: "Vishwakarma Institute of Technology, Pune",
    focus: "Product · UI/UX · Frontend",
  },
  {
    name: "Swapnil Pawar",
    role: "Managing Head",
    education: "B.Tech. Computer Engineering (Software Engineering)",
    institution: "Vishwakarma Institute of Technology, Pune",
    focus: "Frontend · Backend · Engineering",
  },
  {
    name: "Raj Salunkhe",
    role: "Software Engineer · Data Systems",
    education: "B.Tech. Computer Engineering (Data Science)",
    institution: "Vishwakarma Institute of Technology, Pune",
    focus: "Frontend · Backend · Engineering",
    website: "https://www.rajcodex.xyz",
  },
];
