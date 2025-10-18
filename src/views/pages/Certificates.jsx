import { motion } from "framer-motion";
import { Award, Download, Eye, Calendar, Clock, Star, CheckCircle, ExternalLink } from "lucide-react";
import { useState, useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

export default function Certificates() {
  const { darkMode } = useContext(ThemeContext);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const certificates = [
    {
      id: 1,
      title: "React Development Fundamentals",
      issuer: "LearnHub Academy",
      date: "2024-01-15",
      category: "frontend",
      status: "completed",
      score: 95,
      duration: "40 hours",
      description: "Comprehensive course covering React basics, hooks, state management, and component lifecycle.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 2,
      title: "JavaScript Advanced Concepts",
      issuer: "TechLearn Institute",
      date: "2024-02-20",
      category: "programming",
      status: "completed",
      score: 88,
      duration: "60 hours",
      description: "Advanced JavaScript concepts including closures, prototypes, async programming, and ES6+ features.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      issuer: "CodeMaster Academy",
      date: "2024-03-10",
      category: "backend",
      status: "in-progress",
      score: null,
      duration: "50 hours",
      description: "Building scalable backend applications with Node.js, Express, and MongoDB.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 4,
      title: "UI/UX Design Principles",
      issuer: "DesignPro School",
      date: "2024-01-30",
      category: "design",
      status: "completed",
      score: 92,
      duration: "35 hours",
      description: "Learn design thinking, user research, wireframing, and prototyping techniques.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 5,
      title: "Python Data Science",
      issuer: "DataLearn Academy",
      date: "2024-04-05",
      category: "data-science",
      status: "pending",
      score: null,
      duration: "70 hours",
      description: "Data analysis, machine learning, and visualization using Python libraries.",
      image: "/api/placeholder/300/200"
    },
    {
      id: 6,
      title: "AWS Cloud Practitioner",
      issuer: "CloudTech Institute",
      date: "2024-02-15",
      category: "cloud",
      status: "completed",
      score: 90,
      duration: "45 hours",
      description: "Fundamentals of AWS cloud services, architecture, and best practices.",
      image: "/api/placeholder/300/200"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Certificates', count: certificates.length },
    { id: 'completed', name: 'Completed', count: certificates.filter(c => c.status === 'completed').length },
    { id: 'in-progress', name: 'In Progress', count: certificates.filter(c => c.status === 'in-progress').length },
    { id: 'pending', name: 'Pending', count: certificates.filter(c => c.status === 'pending').length },
  ];

  const filteredCertificates = selectedCategory === 'all' 
    ? certificates 
    : certificates.filter(cert => cert.status === selectedCategory);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'in-progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400';
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'in-progress': return <Clock className="w-4 h-4" />;
      case 'pending': return <Calendar className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
    }`}>
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className={`text-3xl font-bold mb-2 ${
            darkMode ? "text-gray-100" : "text-gray-900"
          }`}>
            My Certificates
          </h1>
          <p className={`${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}>
            Track your learning achievements and download your certificates
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {categories.map((category) => (
            <motion.div
              key={category.id}
              whileHover={{ scale: 1.02 }}
              className={`rounded-2xl shadow-lg p-6 cursor-pointer transition-colors ${
                selectedCategory === category.id ? 'ring-2 ring-indigo-500' : ''
              } ${darkMode ? 'bg-gray-800' : 'bg-white'}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    {category.name}
                  </p>
                  <p className={`text-2xl font-bold ${
                    darkMode ? "text-gray-100" : "text-gray-900"
                  }`}>
                    {category.count}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  darkMode ? "bg-indigo-900" : "bg-indigo-100"
                }`}>
                  <Award className={`w-6 h-6 ${
                    darkMode ? "text-indigo-400" : "text-indigo-600"
                  }`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((certificate) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              className={`rounded-2xl shadow-lg overflow-hidden ${
                darkMode ? "bg-gray-800" : "bg-white"
              }`}
            >
              {/* Certificate Image */}
              <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <div className="text-center text-white">
                  <Award className="w-16 h-16 mx-auto mb-2 opacity-80" />
                  <p className="text-sm opacity-90">Certificate Preview</p>
                </div>
              </div>

              {/* Certificate Details */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className={`text-lg font-semibold line-clamp-2 ${
                    darkMode ? "text-gray-100" : "text-gray-900"
                  }`}>
                    {certificate.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getStatusColor(certificate.status)}`}>
                    {getStatusIcon(certificate.status)}
                    {certificate.status.replace('-', ' ')}
                  </span>
                </div>

                <p className={`text-sm mb-4 line-clamp-2 ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}>
                  {certificate.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className={`flex items-center gap-2 text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    <Calendar className="w-4 h-4" />
                    <span>Issued: {new Date(certificate.date).toLocaleDateString()}</span>
                  </div>
                  <div className={`flex items-center gap-2 text-sm ${
                    darkMode ? "text-gray-400" : "text-gray-600"
                  }`}>
                    <Clock className="w-4 h-4" />
                    <span>Duration: {certificate.duration}</span>
                  </div>
                  {certificate.score && (
                    <div className={`flex items-center gap-2 text-sm ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}>
                      <Star className="w-4 h-4" />
                      <span>Score: {certificate.score}%</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {certificate.status === 'completed' ? (
                    <>
                      <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                      <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    </>
                  ) : certificate.status === 'in-progress' ? (
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      Continue Course
                    </button>
                  ) : (
                    <button className="flex-1 bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium cursor-not-allowed">
                      Not Available
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 ${
              darkMode ? "bg-gray-800" : "bg-gray-100"
            }`}>
              <Award className={`w-12 h-12 ${
                darkMode ? "text-gray-500" : "text-gray-400"
              }`} />
            </div>
            <h3 className={`text-lg font-semibold mb-2 ${
              darkMode ? "text-gray-100" : "text-gray-900"
            }`}>
              No certificates found
            </h3>
            <p className={`${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}>
              {selectedCategory === 'all' 
                ? "You don't have any certificates yet. Start a course to earn your first certificate!"
                : `You don't have any ${selectedCategory.replace('-', ' ')} certificates.`
              }
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
