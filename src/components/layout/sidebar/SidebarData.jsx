import {
  LayoutDashboard,
  BookOpen,
  Settings,
  FileText,
  Mic,
  Award,
  MessageSquare,
  Users,
  GraduationCap,
  HelpCircle,
} from "lucide-react";

export const navItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export const learningItems = [
  { name: "Courses", icon: BookOpen, path: "/courses" },
  { name: "Assignments", icon: FileText, path: "/assignments" },
  { name: "Mock Interview", icon: Mic, path: "/mock-interview" },
  { name: "My Certificates", icon: Award, path: "/certificates" },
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
