"use client"
import { ArrowUp, Mail, } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
const Footer = () => {
  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/Shuvajit-coder" },
    { icon: FaLinkedin, href: "https://www.linkedin.com/in/shuvajit-bera-14751a303/" },
    { icon: Mail, href: "mailto:shuva7086@email.com" },
    { icon: FaTwitter, href: "https://twitter.com/yourusername" },
  ];

  return (
    <footer className="relative mt-10 overflow-hidden border-t border-white/10">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-40 w-40 rounded-full bg-violet-500/20 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* Top Glow Line */}
        <div className="mb-8 h-px w-full bg-gradient-to-r from-transparent via-purple-400/60 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-xl font-bold text-transparent">
              Shuvajit Bera
            </h3>

            <p className="mt-2 text-sm text-zinc-400">
              Building modern web experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href }, index) => (
              <a
                key={index}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-full border border-white/10 bg-white/5 p-3 backdrop-blur-md transition-all duration-300 hover:border-purple-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
              >
                <Icon
                  size={18}
                  className="text-zinc-400 transition-colors duration-300 group-hover:text-purple-400"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 md:flex-row">
          <p className="text-sm text-zinc-500">
            © {new Date().getFullYear()} Shuvajit Bera. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="group flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-5 py-2 text-sm text-purple-300 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
          >
            Back to Top
            <ArrowUp
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;