import {
  LayoutDashboard,
  BookOpen,
  Mic,
  Award,
  MessageSquare,
  Users,
  GraduationCap,
  HelpCircle,
  BookAlert,
} from "lucide-react";

export const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
];

export const learningItems = [
  { name: "Courses", icon: BookOpen, path: "/courses" },
  { name: "Assignments",icon: BookOpen , path: "/assignments" },
  { name: "My Certificates", icon: Award, path: "/certificates" },
  { name: "Mock Interview", icon: Mic, path: "/mock-interview" },

];

export const communityItems = [
  { name: "Forums", icon: MessageSquare, path: "/forums" },
  { name: "Discussions", icon: MessageSquare, path: "/discussions" },
  { name: "Study Groups", icon: Users, path: "/study-groups" },
];

export const resourcesItems = [
  { name: "Library", icon: BookOpen, path: "/library" },
  { name: "Tutorials", icon: GraduationCap, path: "/tutorials" },
  { name: "Help", icon: HelpCircle, path: "/help" },
];
