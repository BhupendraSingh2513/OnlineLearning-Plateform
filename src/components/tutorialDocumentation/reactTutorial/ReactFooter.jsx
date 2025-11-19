import React, { useContext } from "react";
import { Menu, X, Github, Linkedin, Globe } from "lucide-react";
import { ThemeContext } from "../../../contexts/ThemeContext";

const ReactFooter = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <>
      {/* FOOTER */}
      <footer className={`py-10 mt-16 border-t ${darkMode ? 'bg-gray-800 text-gray-200 border-gray-600' : 'bg-[#f5f7fa] text-[#1a5276] border-gray-300'}`}>
        <div className="w-full px-6 text-center">
          {/* Footer Top */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-[#1a5276]">
              React js Documentation by <span className="text-[#61DAFB]">Bhupendra Singh</span>
            </h2>

            {/* Social Icons */}
            <div className="flex space-x-5 mt-4 sm:mt-0">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${darkMode ? 'text-gray-300 hover:text-[#FFD700]' : 'text-[#1a5276] hover:text-[#FFD700]'} transition`}
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${darkMode ? 'text-gray-300 hover:text-[#FFD700]' : 'text-[#1a5276] hover:text-[#FFD700]'} transition`}
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://bhupendra-portfolio.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${darkMode ? 'text-gray-300 hover:text-[#FFD700]' : 'text-[#1a5276] hover:text-[#FFD700]'} transition`}
              >
                <Globe size={24} />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className={`border-t my-4 ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}></div>

          {/* Copyright */}
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            © {new Date().getFullYear()} All Rights Reserved | Designed with 💛 by{" "}
            <span className="text-[#FFD700]">Bhupendra Singh</span>
          </p>
        </div>
      </footer>
    </>
  );
};

export default ReactFooter;
