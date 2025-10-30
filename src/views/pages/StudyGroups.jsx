import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, MessageCircle, Plus, Search, BookOpen, X } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import Layout from "../../components/Layout";

export default function StudyGroups() {
  const { darkMode } = useContext(ThemeContext);
  const [groups, setGroups] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: "", topic: "", description: "", image: "" });
  const [joinedGroups, setJoinedGroups] = useState([]);

  // 🔹 Load groups and joined groups from localStorage
  useEffect(() => {
    const savedGroups = localStorage.getItem("studyGroups");
    const savedJoined = localStorage.getItem("joinedGroups");
    if (savedGroups) {
      setGroups(JSON.parse(savedGroups));
    } else {
      const defaultGroups = [
        {
          id: 1,
          name: "React Developers",
          topic: "Web Development",
          members: 245,
          description:
            "Discuss React best practices, hooks, and frontend performance.",
          image:
            "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=60",
        },
        {
          id: 2,
          name: "Data Science Enthusiasts",
          topic: "Machine Learning",
          members: 310,
          description:
            "Learn and share about data analysis, visualization, and ML models.",
          image:
            "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=60",
        },
        {
          id: 3,
          name: "UI/UX Designers Hub",
          topic: "Design",
          members: 180,
          description:
            "Collaborate on user-centered design and creative UI solutions.",
          image:
            "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=60",
        },
        {
          id: 4,
          name: "AI Research Group",
          topic: "Artificial Intelligence",
          members: 420,
          description:
            "Explore neural networks, deep learning, and future AI innovations.",
          image:
            "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=60",
        },
      ];
      setGroups(defaultGroups);
      localStorage.setItem("studyGroups", JSON.stringify(defaultGroups));
    }
    if (savedJoined) {
      setJoinedGroups(JSON.parse(savedJoined));
    }
  }, []);

  // 🔹 Save groups and joined groups to localStorage
  useEffect(() => {
    if (groups.length > 0) {
      localStorage.setItem("studyGroups", JSON.stringify(groups));
    }
  }, [groups]);

  useEffect(() => {
    localStorage.setItem("joinedGroups", JSON.stringify(joinedGroups));
  }, [joinedGroups]);

  // 🔹 Handle creating new group
  const handleCreateGroup = () => {
    if (!newGroup.name.trim() || !newGroup.topic.trim() || !newGroup.description.trim()) return;
    const group = {
      id: Date.now(),
      name: newGroup.name,
      topic: newGroup.topic,
      description: newGroup.description,
      image: newGroup.image || "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=60",
      members: 1,
    };
    setGroups([group, ...groups]);
    setNewGroup({ name: "", topic: "", description: "", image: "" });
    setShowModal(false);
  };

  // 🔹 Handle joining/leaving group
  const handleJoinGroup = (groupId) => {
    if (joinedGroups.includes(groupId)) {
      setJoinedGroups(joinedGroups.filter(id => id !== groupId));
      setGroups(groups.map(g => g.id === groupId ? { ...g, members: g.members - 1 } : g));
    } else {
      setJoinedGroups([...joinedGroups, groupId]);
      setGroups(groups.map(g => g.id === groupId ? { ...g, members: g.members + 1 } : g));
    }
  };

  const filteredGroups = groups.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="max-w-6xl mx-auto p-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-3">
            <h2 className="text-3xl font-semibold flex items-center gap-2">
              <Users className="text-indigo-500" />
              Study Groups
            </h2>

            {/* Search + Add */}
            <div className="flex items-center gap-3">
              <div
                className={`flex items-center px-3 py-2 rounded-lg w-64 ${
                  darkMode ? "bg-gray-800" : "bg-white"
                } border border-gray-300 dark:border-gray-700 shadow-sm`}
              >
                <Search size={18} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search groups..."
                  className="w-full outline-none bg-transparent text-sm"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                <Plus size={16} />
                Create Group
              </button>
            </div>
          </div>

          {/* Modal for New Group */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                className={`p-6 rounded-2xl shadow-lg w-full max-w-md ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">Create New Study Group</h3>
                  <button onClick={() => setShowModal(false)}>
                    <X size={20} />
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Group Name"
                  className={`w-full p-2 mb-3 rounded-lg border ${
                    darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                  }`}
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Topic"
                  className={`w-full p-2 mb-3 rounded-lg border ${
                    darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                  }`}
                  value={newGroup.topic}
                  onChange={(e) => setNewGroup({ ...newGroup, topic: e.target.value })}
                />
                <textarea
                  rows="3"
                  placeholder="Description"
                  className={`w-full p-2 mb-3 rounded-lg border ${
                    darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                  }`}
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                />
                <input
                  type="text"
                  placeholder="Image URL (optional)"
                  className={`w-full p-2 mb-4 rounded-lg border ${
                    darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-100 border-gray-300"
                  }`}
                  value={newGroup.image}
                  onChange={(e) => setNewGroup({ ...newGroup, image: e.target.value })}
                />
                <button
                  onClick={handleCreateGroup}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg"
                >
                  Create Group
                </button>
              </motion.div>
            </div>
          )}

          {/* Groups Grid */}
          {filteredGroups.length > 0 ? (
            <motion.div
              layout
              className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredGroups.map((group) => (
                <motion.div
                  key={group.id}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 120 }}
                  className={`rounded-2xl overflow-hidden shadow-lg border transition-colors ${
                    darkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <img
                    src={group.image}
                    alt={group.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-indigo-500 mb-1">
                      {group.name}
                    </h3>
                    <p className="text-sm mb-2">{group.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <BookOpen size={14} /> {group.topic}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={14} /> {group.members} members
                      </span>
                    </div>
                    <button
                      onClick={() => handleJoinGroup(group.id)}
                      className={`mt-4 w-full flex items-center justify-center gap-2 text-white py-2 rounded-lg text-sm font-medium ${
                        joinedGroups.includes(group.id)
                          ? "bg-green-500 hover:bg-green-600"
                          : "bg-indigo-500 hover:bg-indigo-600"
                      }`}
                    >
                      <MessageCircle size={16} />
                      {joinedGroups.includes(group.id) ? "Joined" : "Join Discussion"}
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <p className="text-center text-gray-500 mt-10">
              No groups found matching your search.
            </p>
          )}
        </div>
      </div>
    </>
  );
}
