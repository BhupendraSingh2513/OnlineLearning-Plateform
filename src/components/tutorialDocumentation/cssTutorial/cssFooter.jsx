import { Menu, X, Github, Linkedin, Globe } from "lucide-react";

const CssFooter = () => {

  return (
    <>
      {/* FOOTER */}
      <footer className="bg-[#f5f7fa] text-[#1a5276] py-10 mt-16 border-t border-gray-300">
        <div className="w-full px-6 text-center">
          {/* Footer Top */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-[#1a5276]">
              CSS Documentation by <span className="text-[hsl(206,100%,50%)]">Bhupendra Singh</span>
            </h2>

            {/* Social Icons */}
            <div className="flex space-x-5 mt-4 sm:mt-0">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a5276] hover:text-[#FFD700] transition"
              >
                <Github size={24} />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a5276] hover:text-[#FFD700] transition"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://bhupendra-portfolio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1a5276] hover:text-[#FFD700] transition"
              >
                <Globe size={24} />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-300 my-4"></div>

          {/* Copyright */}
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} All Rights Reserved | Designed with 💛 by{" "}
            <span className="text-[#FFD700]">Bhupendra Singh</span>
          </p>
        </div>
      </footer>
    </>
  );
};

export default CssFooter;
