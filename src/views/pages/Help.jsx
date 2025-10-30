import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Mail, MessageCircle, Phone, ChevronDown } from "lucide-react";
import { ThemeContext } from "../../contexts/ThemeContext";
import Layout from "../../components/Layout";

export default function Help() {
  const { darkMode } = useContext(ThemeContext);

  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How do I enroll in a course?",
      answer:
        "Simply go to the Courses section, choose your preferred course, and click on 'Enroll Now'. You’ll be added to the course dashboard immediately.",
    },
    {
      question: "How can I reset my password?",
      answer:
        "Go to Settings > Account Security and click on 'Change Password'. You can reset it using your registered email address.",
    },
    {
      question: "Can I access my courses offline?",
      answer:
        "Currently, our platform supports online access only. However, we’re working on adding offline access in the future updates.",
    },
    {
      question: "Where can I get my course certificate?",
      answer:
        "Once you complete all lessons and assignments, you can download your course certificate from the 'My Learning' section.",
    },
  ];

  return (
    <>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 py-10">
          <h2 className="text-3xl font-semibold mb-6 flex items-center gap-2">
            <HelpCircle className="text-indigo-500" /> Help & Support
          </h2>

          {/* 🔹 FAQ Section */}
          <section className="mb-10">
            <h3 className="text-xl font-semibold mb-4">Frequently Asked Questions</h3>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  className={`rounded-xl border shadow-sm cursor-pointer transition-colors ${
                    darkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                  whileHover={{ scale: 1.01 }}
                >
                  <div
                    onClick={() =>
                      setOpenFAQ(openFAQ === index ? null : index)
                    }
                    className="flex justify-between items-center px-5 py-4"
                  >
                    <span className="font-medium">{faq.question}</span>
                    <ChevronDown
                      className={`transition-transform ${
                        openFAQ === index ? "rotate-180 text-indigo-500" : ""
                      }`}
                    />
                  </div>
                  <AnimatePresence>
                    {openFAQ === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-4 text-gray-400 dark:text-gray-300 text-sm"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </section>

          {/* 🔹 Contact Support */}
          <section className="mb-10">
            <h3 className="text-xl font-semibold mb-4">Contact Support</h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className={`rounded-xl p-6 shadow-md border flex flex-col items-center text-center ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <Mail className="text-indigo-500 w-8 h-8 mb-3" />
                <h4 className="font-medium mb-2">Email Support</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  Get in touch with our team via email.
                </p>
                <a
                  href="mailto:support@learnhub.com"
                  className="text-indigo-500 hover:underline text-sm"
                >
                  support@learnhub.com
                </a>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03 }}
                className={`rounded-xl p-6 shadow-md border flex flex-col items-center text-center ${
                  darkMode
                    ? "bg-gray-800 border-gray-700"
                    : "bg-white border-gray-200"
                }`}
              >
                <Phone className="text-indigo-500 w-8 h-8 mb-3" />
                <h4 className="font-medium mb-2">Call Us</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                  We’re available Mon–Fri, 9AM–6PM.
                </p>
                <a
                  href="tel:+911234567890"
                  className="text-indigo-500 hover:underline text-sm"
                >
                  +91 12345 67890
                </a>
              </motion.div>
            </div>
          </section>

          {/* 🔹 Helpful Resources */}
          <section>
            <h3 className="text-xl font-semibold mb-4">Helpful Resources</h3>
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
              {[
                {
                  title: "Getting Started Guide",
                  desc: "Learn how to make the most out of our learning platform.",
                  link: "#",
                },
                {
                  title: "Instructor Support",
                  desc: "For teachers & course creators to manage content.",
                  link: "#",
                },
                {
                  title: "Community Forum",
                  desc: "Join discussions, ask questions, and share insights.",
                  link: "#",
                },
              ].map((res, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  className={`rounded-xl p-5 shadow-md border transition-colors ${
                    darkMode
                      ? "bg-gray-800 border-gray-700"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <h4 className="font-medium text-indigo-500 mb-1">{res.title}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    {res.desc}
                  </p>
                  <a
                    href={res.link}
                    className="text-sm text-indigo-500 hover:underline"
                  >
                    Learn More →
                  </a>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
