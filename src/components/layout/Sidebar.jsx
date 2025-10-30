import { AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  navItems,
  learningItems,
  communityItems,
  resourcesItems,
} from "./sidebar/SidebarData";
import SidebarNavItem from "./sidebar/SidebarNavItem";
import SidebarDropdown from "./sidebar/SidebarDropdown";
import SidebarAuthSection from "./sidebar/SidebarAuthSection";

export default function Sidebar({ sidebarOpen, setSidebarOpen, collapsed, setCollapsed, darkMode }) {
  const location = useLocation();
  const { isAuthenticated, user, openAuthModal, logout } = useAuth();

  const toggleCollapse = () => setCollapsed((c) => !c);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <div
            onClick={closeSidebar}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full z-40 p-5 shadow-lg transition-all ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
        style={{ width: collapsed ? 80 : 256 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          {!collapsed && <h2 className="text-2xl font-bold text-indigo-600">LearnHub</h2>}
          <button onClick={toggleCollapse}>
            {collapsed ? (
              <Menu className="w-6 h-6 text-indigo-500" />
            ) : (
              <X className="w-6 h-6 text-indigo-500" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => (
            <SidebarNavItem
              key={item.name}
              item={item}
              location={location}
              darkMode={darkMode}
              collapsed={collapsed}
            />
          ))}

          <SidebarDropdown
            title="Learning"
            icon={learningItems[0].icon}
            items={learningItems}
            location={location}
            darkMode={darkMode}
            collapsed={collapsed}
          />

          <SidebarDropdown
            title="Resources"
            icon={resourcesItems[0].icon}
            items={resourcesItems}
            location={location}
            darkMode={darkMode}
            collapsed={collapsed}
          />

          <SidebarDropdown
            title="Community"
            icon={communityItems[0].icon}
            items={communityItems}
            location={location}
            darkMode={darkMode}
            collapsed={collapsed}
          />

          <SidebarAuthSection
            isAuthenticated={isAuthenticated}
            user={user}
            openAuthModal={openAuthModal}
            logout={logout}
            darkMode={darkMode}
            collapsed={collapsed}
          />
        </nav>
      </aside>
    </>
  );
}



// import { AnimatePresence } from "framer-motion";
// import {
//   X,
//   Menu,
//   LayoutDashboard,
//   BookOpen,
//   Settings,
//   LogIn,
//   LogOut,
//   User,
//   UserPlus,
//   ChevronDown,
//   GraduationCap,
//   FileText,
//   Mic,
//   Award,
//   MessageSquare,
//   Users,
//   HelpCircle,
// } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";
// import { useAuth } from "../../contexts/AuthContext";
// import { useState, useEffect, useRef } from "react";

// export default function Sidebar({
//   sidebarOpen,
//   setSidebarOpen,
//   collapsed,
//   setCollapsed,
//   darkMode,
// }) {
//   const location = useLocation();
//   const { isAuthenticated, user, openAuthModal, logout } = useAuth();
//   const [showAuthDropdown, setShowAuthDropdown] = useState(false);
//   const [showLearningDropdown, setShowLearningDropdown] = useState(false);
//   const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
//   const [showResourcesDropdown, setShowResourcesDropdown] = useState(false);
//   const dropdownRef = useRef(null);
//   const learningDropdownRef = useRef(null);
//   const communityDropdownRef = useRef(null);
//   const resourcesDropdownRef = useRef(null);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setShowAuthDropdown(false);
//       }
//       if (learningDropdownRef.current && !learningDropdownRef.current.contains(event.target)) {
//         setShowLearningDropdown(false);
//       }
//       if (communityDropdownRef.current && !communityDropdownRef.current.contains(event.target)) {
//         setShowCommunityDropdown(false);
//       }
//       if (resourcesDropdownRef.current && !resourcesDropdownRef.current.contains(event.target)) {
//         setShowResourcesDropdown(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const navItems = [
//     { name: "Dashboard", icon: LayoutDashboard, path: "/" },
//     { name: "Settings", icon: Settings, path: "/settings" },
//   ];

//   const learningItems = [
//     { name: "Courses", icon: BookOpen, path: "/courses" },
//     { name: "Assignments", icon: FileText, path: "/assignments" },
//     { name: "Mock Interview", icon: Mic, path: "/mock-interview" },
//     { name: "My Certificates", icon: Award, path: "/certificates" },
//   ];

//   const communityItems = [
//     { name: "Forums", icon: MessageSquare, path: "/forums" },
//     { name: "Discussions", icon: MessageSquare, path: "/discussions" },
//     { name: "Study Groups", icon: Users, path: "/study-groups" },
//   ];

//   const resourcesItems = [
//     { name: "Library", icon: BookOpen, path: "/library" },
//     { name: "Tutorials", icon: GraduationCap, path: "/tutorials" },
//     { name: "Help", icon: HelpCircle, path: "/help" },
//   ];

//   const toggleCollapse = () => setCollapsed((c) => !c);
//   const closeSidebar = () => setSidebarOpen(false);

//   // Check if any learning item is active
//   const isLearningActive = () => {
//     return learningItems.some(item => location.pathname === item.path);
//   };

//   // Check if any community item is active
//   const isCommunityActive = () => {
//     return communityItems.some(item => location.pathname === item.path);
//   };

//   // Check if any resources item is active
//   const isResourcesActive = () => {
//     return resourcesItems.some(item => location.pathname === item.path);
//   };

//   return (
//     <>
//       {/* Mobile Overlay */}
//       <AnimatePresence>
//         {sidebarOpen && (
//           <div
//             key="overlay"
//             onClick={closeSidebar}
//             className="fixed inset-0 bg-black/50 z-30 lg:hidden"
//           />
//         )}
//       </AnimatePresence>

//       {/* Mobile Sidebar */}
//       <AnimatePresence>
//         {sidebarOpen && (
//           <aside
//             key="mobileSidebar"
//             className={`fixed top-0 left-0 h-full w-64 z-40 p-5 shadow-lg ${
//               darkMode ? "bg-gray-800" : "bg-white"
//             } lg:hidden`}
//           >
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-2xl font-bold text-indigo-600">LearnHub</h2>
//               <button onClick={closeSidebar}>
//                 <X className="w-6 h-6" />
//               </button>
//             </div>
//             <nav className="space-y-3">
//               {navItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.path}
//                   onClick={closeSidebar}
//                   className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                     location.pathname === item.path
//                       ? darkMode
//                         ? "bg-gray-700 text-indigo-400"
//                         : "bg-indigo-100 text-indigo-600"
//                       : darkMode
//                       ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                       : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                   }`}
//                 >
//                   <item.icon className="w-5 h-5" />
//                   <span>{item.name}</span>
//                 </Link>
//               ))}

//               {/* Learning Dropdown */}
//               <div className="relative" ref={learningDropdownRef}>
//                 <button
//                   onClick={() => setShowLearningDropdown(!showLearningDropdown)}
//                   className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md transition-colors ${
//                     isLearningActive()
//                       ? darkMode
//                         ? "bg-gray-700 text-indigo-400"
//                         : "bg-indigo-100 text-indigo-600"
//                       : darkMode
//                       ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                       : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <GraduationCap className="w-5 h-5" />
//                     <span>Learning</span>
//                   </div>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${
//                     showLearningDropdown ? 'rotate-180' : ''
//                   }`} />
//                 </button>

//                 {showLearningDropdown && (
//                   <div className={`mt-2 ml-4 space-y-2 ${
//                     darkMode ? 'bg-gray-800' : 'bg-gray-50'
//                   } rounded-md p-2`}>
//                     {learningItems.map((item) => (
//                       <Link
//                         key={item.name}
//                         to={item.path}
//                         onClick={() => {
//                           setShowLearningDropdown(false);
//                           closeSidebar();
//                         }}
//                         className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                           location.pathname === item.path
//                             ? darkMode
//                               ? "bg-gray-700 text-indigo-400"
//                               : "bg-indigo-100 text-indigo-600"
//                             : darkMode
//                             ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                             : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                         }`}
//                       >
//                         <item.icon className="w-4 h-4" />
//                         <span>{item.name}</span>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Community Dropdown */}
//               <div className="relative" ref={communityDropdownRef}>
//                 <button
//                   onClick={() => setShowCommunityDropdown(!showCommunityDropdown)}
//                   className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md transition-colors ${
//                     isCommunityActive()
//                       ? darkMode
//                         ? "bg-gray-700 text-indigo-400"
//                         : "bg-indigo-100 text-indigo-600"
//                       : darkMode
//                       ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                       : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <Users className="w-5 h-5" />
//                     <span>Community</span>
//                   </div>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${
//                     showCommunityDropdown ? 'rotate-180' : ''
//                   }`} />
//                 </button>

//                 {showCommunityDropdown && (
//                   <div className={`mt-2 ml-4 space-y-2 ${
//                     darkMode ? 'bg-gray-800' : 'bg-gray-50'
//                   } rounded-md p-2`}>
//                     {communityItems.map((item) => (
//                       <Link
//                         key={item.name}
//                         to={item.path}
//                         onClick={() => {
//                           setShowCommunityDropdown(false);
//                           closeSidebar();
//                         }}
//                         className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                           location.pathname === item.path
//                             ? darkMode
//                               ? "bg-gray-700 text-indigo-400"
//                               : "bg-indigo-100 text-indigo-600"
//                             : darkMode
//                             ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                             : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                         }`}
//                       >
//                         <item.icon className="w-4 h-4" />
//                         <span>{item.name}</span>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Resources Dropdown */}
//               <div className="relative" ref={resourcesDropdownRef}>
//                 <button
//                   onClick={() => setShowResourcesDropdown(!showResourcesDropdown)}
//                   className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md transition-colors ${
//                     isResourcesActive()
//                       ? darkMode
//                         ? "bg-gray-700 text-indigo-400"
//                         : "bg-indigo-100 text-indigo-600"
//                       : darkMode
//                       ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                       : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                   }`}
//                 >
//                   <div className="flex items-center gap-3">
//                     <HelpCircle className="w-5 h-5" />
//                     <span>Resources</span>
//                   </div>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${
//                     showResourcesDropdown ? 'rotate-180' : ''
//                   }`} />
//                 </button>

//                 {showResourcesDropdown && (
//                   <div className={`mt-2 ml-4 space-y-2 ${
//                     darkMode ? 'bg-gray-800' : 'bg-gray-50'
//                   } rounded-md p-2`}>
//                     {resourcesItems.map((item) => (
//                       <Link
//                         key={item.name}
//                         to={item.path}
//                         onClick={() => {
//                           setShowResourcesDropdown(false);
//                           closeSidebar();
//                         }}
//                         className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                           location.pathname === item.path
//                             ? darkMode
//                               ? "bg-gray-700 text-indigo-400"
//                               : "bg-indigo-100 text-indigo-600"
//                             : darkMode
//                             ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                             : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                         }`}
//                       >
//                         <item.icon className="w-4 h-4" />
//                         <span>{item.name}</span>
//                       </Link>
//                     ))}
//                   </div>
//                 )}
//               </div>
              
//               {/* Authentication Section */}
//               <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
//                 {isAuthenticated ? (
//                   <div className="space-y-2">
//                     <div className={`flex items-center gap-3 px-3 py-2 rounded-md ${
//                       darkMode ? "bg-gray-700" : "bg-gray-50"
//                     }`}>
//                       <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
//                         <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
//                       </div>
//                       <div className="flex-1 min-w-0">
//                         <p className={`text-sm font-medium truncate ${
//                           darkMode ? "text-gray-200" : "text-gray-800"
//                         }`}>
//                           {user?.name}
//                         </p>
//                         <p className={`text-xs truncate ${
//                           darkMode ? "text-gray-400" : "text-gray-500"
//                         }`}>
//                           {user?.phoneNumber}
//                         </p>
//                       </div>
//                     </div>
//                     <button
//                       onClick={() => {
//                         logout();
//                         closeSidebar();
//                       }}
//                       className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                         darkMode
//                           ? "text-gray-300 hover:text-red-400 hover:bg-gray-700"
//                           : "text-gray-700 hover:text-red-600 hover:bg-red-50"
//                       }`}
//                     >
//                       <LogOut className="w-5 h-5" />
//                       <span>Sign Out</span>
//                     </button>
//                   </div>
//                 ) : (
//                   <div className="relative" ref={dropdownRef}>
//                     <button
//                       onClick={() => setShowAuthDropdown(!showAuthDropdown)}
//                       className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md transition-colors ${
//                         darkMode
//                           ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                           : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                       }`}
//                     >
//                       <div className="flex items-center gap-3">
//                         <LogIn className="w-5 h-5" />
//                         <span>Authentication</span>
//                       </div>
//                       <ChevronDown className={`w-4 h-4 transition-transform ${
//                         showAuthDropdown ? 'rotate-180' : ''
//                       }`} />
//                     </button>
                    
//                     {showAuthDropdown && (
//                       <div className={`mt-2 ml-4 space-y-2 ${
//                         darkMode ? 'bg-gray-800' : 'bg-gray-50'
//                       } rounded-md p-2`}>
//                         <button
//                           onClick={() => {
//                             openAuthModal('login');
//                             setShowAuthDropdown(false);
//                             closeSidebar();
//                           }}
//                           className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                             darkMode
//                               ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                               : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                           }`}
//                         >
//                           <LogIn className="w-4 h-4" />
//                           <span>Log In</span>
//                         </button>
//                         <button
//                           onClick={() => {
//                             openAuthModal('signup');
//                             setShowAuthDropdown(false);
//                             closeSidebar();
//                           }}
//                           className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                             darkMode
//                               ? "text-gray-300 hover:text-green-400 hover:bg-gray-700"
//                               : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                           }`}
//                         >
//                           <UserPlus className="w-4 h-4" />
//                           <span>Sign Up</span>
//                         </button>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </nav>
//           </aside>
//         )}
//       </AnimatePresence>

//       {/* Desktop Sidebar */}
//       <aside
//         className={`hidden lg:flex flex-col h-full p-5 shadow-xl transition-all duration-300 ${
//           darkMode ? "bg-gray-800" : "bg-white"
//         }`}
//         style={{ width: collapsed ? 80 : 256 }}
//       >
//         <div className="flex items-center justify-between mb-6">
//           {!collapsed && (
//             <h2 className="text-2xl font-bold text-indigo-600 truncate">
//               LearnHub
//             </h2>
//           )}
//           <button onClick={toggleCollapse}>
//             {collapsed ? (
//               <Menu className="w-6 h-6 text-indigo-500" />
//             ) : (
//               <X className="w-6 h-6 text-indigo-500" />
//             )}
//           </button>
//         </div>

//         <nav className="space-y-2">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.path}
//               className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
//                 location.pathname === item.path
//                   ? darkMode
//                     ? "bg-gray-700 text-indigo-400"
//                     : "bg-indigo-100 text-indigo-600"
//                   : darkMode
//                   ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                   : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//               }`}
//             >
//               <item.icon className="w-5 h-5" />
//               {!collapsed && <span className="truncate">{item.name}</span>}
//             </Link>
//           ))}

//           {/* Learning Dropdown */}
//           <div className="relative" ref={learningDropdownRef}>
//             <button
//               onClick={() => setShowLearningDropdown(!showLearningDropdown)}
//               className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                 isLearningActive()
//                   ? darkMode
//                     ? "bg-gray-700 text-indigo-400"
//                     : "bg-indigo-100 text-indigo-600"
//                   : darkMode
//                   ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                   : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//               }`}
//               title={collapsed ? "Learning" : ""}
//             >
//               <GraduationCap className="w-5 h-5" />
//               {!collapsed && (
//                 <>
//                   <span className="truncate">Learning</span>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${
//                     showLearningDropdown ? 'rotate-180' : ''
//                   }`} />
//                 </>
//               )}
//             </button>

//             {!collapsed && showLearningDropdown && (
//               <div className={`mt-2 ml-4 space-y-2 ${
//                 darkMode ? 'bg-gray-800' : 'bg-gray-50'
//               } rounded-md p-2`}>
//                 {learningItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setShowLearningDropdown(false)}
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                       location.pathname === item.path
//                         ? darkMode
//                           ? "bg-gray-700 text-indigo-400"
//                           : "bg-indigo-100 text-indigo-600"
//                         : darkMode
//                         ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                         : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                     }`}
//                   >
//                     <item.icon className="w-4 h-4" />
//                     <span className="truncate">{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}

//             {collapsed && showLearningDropdown && (
//               <div className={`absolute left-full top-0 ml-2 space-y-2 ${
//                 darkMode ? 'bg-gray-800' : 'bg-white'
//               } rounded-md p-2 shadow-lg border border-gray-200 dark:border-gray-700`}>
//                 {learningItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setShowLearningDropdown(false)}
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
//                       location.pathname === item.path
//                         ? darkMode
//                           ? "bg-gray-700 text-indigo-400"
//                           : "bg-indigo-100 text-indigo-600"
//                         : darkMode
//                         ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                         : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                     }`}
//                   >
//                     <item.icon className="w-4 h-4" />
//                     <span>{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Community Dropdown */}
//           <div className="relative" ref={communityDropdownRef}>
//             <button
//               onClick={() => setShowCommunityDropdown(!showCommunityDropdown)}
//               className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                 isCommunityActive()
//                   ? darkMode
//                     ? "bg-gray-700 text-indigo-400"
//                     : "bg-indigo-100 text-indigo-600"
//                   : darkMode
//                   ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                   : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//               }`}
//               title={collapsed ? "Community" : ""}
//             >
//               <Users className="w-5 h-5" />
//               {!collapsed && (
//                 <>
//                   <span className="truncate">Community</span>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${
//                     showCommunityDropdown ? 'rotate-180' : ''
//                   }`} />
//                 </>
//               )}
//             </button>

//             {!collapsed && showCommunityDropdown && (
//               <div className={`mt-2 ml-4 space-y-2 ${
//                 darkMode ? 'bg-gray-800' : 'bg-gray-50'
//               } rounded-md p-2`}>
//                 {communityItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setShowCommunityDropdown(false)}
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                       location.pathname === item.path
//                         ? darkMode
//                           ? "bg-gray-700 text-indigo-400"
//                           : "bg-indigo-100 text-indigo-600"
//                         : darkMode
//                         ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                         : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                     }`}
//                   >
//                     <item.icon className="w-4 h-4" />
//                     <span className="truncate">{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}

//             {collapsed && showCommunityDropdown && (
//               <div className={`absolute left-full top-0 ml-2 space-y-2 ${
//                 darkMode ? 'bg-gray-800' : 'bg-white'
//               } rounded-md p-2 shadow-lg border border-gray-200 dark:border-gray-700`}>
//                 {communityItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setShowCommunityDropdown(false)}
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
//                       location.pathname === item.path
//                         ? darkMode
//                           ? "bg-gray-700 text-indigo-400"
//                           : "bg-indigo-100 text-indigo-600"
//                         : darkMode
//                         ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                         : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                     }`}
//                   >
//                     <item.icon className="w-4 h-4" />
//                     <span>{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>

//           {/* Resources Dropdown */}
//           <div className="relative" ref={resourcesDropdownRef}>
//             <button
//               onClick={() => setShowResourcesDropdown(!showResourcesDropdown)}
//               className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                 isResourcesActive()
//                   ? darkMode
//                     ? "bg-gray-700 text-indigo-400"
//                     : "bg-indigo-100 text-indigo-600"
//                   : darkMode
//                   ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                   : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//               }`}
//               title={collapsed ? "Resources" : ""}
//             >
//               <HelpCircle className="w-5 h-5" />
//               {!collapsed && (
//                 <>
//                   <span className="truncate">Resources</span>
//                   <ChevronDown className={`w-4 h-4 transition-transform ${
//                     showResourcesDropdown ? 'rotate-180' : ''
//                   }`} />
//                 </>
//               )}
//             </button>

//             {!collapsed && showResourcesDropdown && (
//               <div className={`mt-2 ml-4 space-y-2 ${
//                 darkMode ? 'bg-gray-800' : 'bg-gray-50'
//               } rounded-md p-2`}>
//                 {resourcesItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setShowResourcesDropdown(false)}
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                       location.pathname === item.path
//                         ? darkMode
//                           ? "bg-gray-700 text-indigo-400"
//                           : "bg-indigo-100 text-indigo-600"
//                         : darkMode
//                         ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                         : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                     }`}
//                   >
//                     <item.icon className="w-4 h-4" />
//                     <span className="truncate">{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}

//             {collapsed && showResourcesDropdown && (
//               <div className={`absolute left-full top-0 ml-2 space-y-2 ${
//                 darkMode ? 'bg-gray-800' : 'bg-white'
//               } rounded-md p-2 shadow-lg border border-gray-200 dark:border-gray-700`}>
//                 {resourcesItems.map((item) => (
//                   <Link
//                     key={item.name}
//                     to={item.path}
//                     onClick={() => setShowResourcesDropdown(false)}
//                     className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
//                       location.pathname === item.path
//                         ? darkMode
//                           ? "bg-gray-700 text-indigo-400"
//                           : "bg-indigo-100 text-indigo-600"
//                         : darkMode
//                         ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                         : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                     }`}
//                   >
//                     <item.icon className="w-4 h-4" />
//                     <span>{item.name}</span>
//                   </Link>
//                 ))}
//               </div>
//             )}
//           </div>
          
//           {/* Authentication Section */}
//           <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
//             {isAuthenticated ? (
//               <div className="space-y-2">
//                 {!collapsed ? (
//                   <div className={`flex items-center gap-3 px-3 py-2 rounded-md ${
//                     darkMode ? "bg-gray-700" : "bg-gray-50"
//                   }`}>
//                     <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
//                       <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className={`text-sm font-medium truncate ${
//                         darkMode ? "text-gray-200" : "text-gray-800"
//                       }`}>
//                         {user?.name}
//                       </p>
//                       <p className={`text-xs truncate ${
//                         darkMode ? "text-gray-400" : "text-gray-500"
//                       }`}>
//                         {user?.phoneNumber}
//                       </p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="flex justify-center">
//                     <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-full">
//                       <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
//                     </div>
//                   </div>
//                 )}
//                 <button
//                   onClick={logout}
//                   className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                     darkMode
//                       ? "text-gray-300 hover:text-red-400 hover:bg-gray-700"
//                       : "text-gray-700 hover:text-red-600 hover:bg-red-50"
//                   }`}
//                   title={collapsed ? "Sign Out" : ""}
//                 >
//                   <LogOut className="w-5 h-5" />
//                   {!collapsed && <span className="truncate">Sign Out</span>}
//                 </button>
//               </div>
//             ) : (
//               <div className="relative" ref={dropdownRef}>
//                 <button
//                   onClick={() => setShowAuthDropdown(!showAuthDropdown)}
//                   className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                     darkMode
//                       ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                       : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                   }`}
//                   title={collapsed ? "Authentication" : ""}
//                 >
//                   <LogIn className="w-5 h-5" />
//                   {!collapsed && (
//                     <>
//                       <span className="truncate">Authentication</span>
//                       <ChevronDown className={`w-4 h-4 transition-transform ${
//                         showAuthDropdown ? 'rotate-180' : ''
//                       }`} />
//                     </>
//                   )}
//                 </button>
                
//                 {!collapsed && showAuthDropdown && (
//                   <div className={`mt-2 ml-4 space-y-2 ${
//                     darkMode ? 'bg-gray-800' : 'bg-gray-50'
//                   } rounded-md p-2`}>
//                     <button
//                       onClick={() => {
//                         openAuthModal('login');
//                         setShowAuthDropdown(false);
//                       }}
//                       className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                         darkMode
//                           ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                           : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                       }`}
//                     >
//                       <LogIn className="w-4 h-4" />
//                       <span className="truncate">Log In</span>
//                     </button>
//                     <button
//                       onClick={() => {
//                         openAuthModal('signup');
//                         setShowAuthDropdown(false);
//                       }}
//                       className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors w-full ${
//                         darkMode
//                           ? "text-gray-300 hover:text-green-400 hover:bg-gray-700"
//                           : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                       }`}
//                     >
//                       <UserPlus className="w-4 h-4" />
//                       <span className="truncate">Sign Up</span>
//                     </button>
//                   </div>
//                 )}
                
//                 {collapsed && showAuthDropdown && (
//                   <div className={`absolute left-full top-0 ml-2 space-y-2 ${
//                     darkMode ? 'bg-gray-800' : 'bg-white'
//                   } rounded-md p-2 shadow-lg border border-gray-200 dark:border-gray-700`}>
//                     <button
//                       onClick={() => {
//                         openAuthModal('login');
//                         setShowAuthDropdown(false);
//                       }}
//                       className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
//                         darkMode
//                           ? "text-gray-300 hover:text-indigo-400 hover:bg-gray-700"
//                           : "text-gray-700 hover:text-indigo-600 hover:bg-indigo-50"
//                       }`}
//                     >
//                       <LogIn className="w-4 h-4" />
//                       <span>Log In</span>
//                     </button>
//                     <button
//                       onClick={() => {
//                         openAuthModal('signup');
//                         setShowAuthDropdown(false);
//                       }}
//                       className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
//                         darkMode
//                           ? "text-gray-300 hover:text-green-400 hover:bg-gray-700"
//                           : "text-gray-700 hover:text-green-600 hover:bg-green-50"
//                       }`}
//                     >
//                       <UserPlus className="w-4 h-4" />
//                       <span>Sign Up</span>
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </div>
//         </nav>
//       </aside>
//     </>
//   );
// }
