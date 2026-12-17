
import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const personalInfo = {
  name: 'Sai Teja Rajaboyina',
  email: 'rsaiteja301@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sai-teja-rajaboyina/',
  github: '', // Add your GitHub profile URL here
};

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { isDark } = useTheme();

  const socialLinks = [
    {
      name: 'Email',
      url: `mailto:${personalInfo.email}`,
      icon: Mail,
    },
    {
      name: 'LinkedIn',
      url: personalInfo.linkedin,
      icon: Linkedin,
    },
    {
      name: 'GitHub',
      url: personalInfo.github,
      icon: Github,
    },
  ].filter((link) => link.url);

  const quickLinks = ['About', 'Experience', 'Projects', 'Skills', 'Contact'];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (section) => {
    const element = document.getElementById(section.toLowerCase());

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <footer
      className={`border-t py-12 ${
        isDark
          ? 'bg-gray-950 border-gray-800'
          : 'bg-white border-gray-200'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid md:grid-cols-3 gap-8 mb-8">

          {/* Brand */}
          <div>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300"
            >
              STR
            </button>

            <p
              className={`mt-4 text-sm leading-relaxed max-w-xs ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Software Engineer focused on building practical AI-powered
              applications, intelligent automation, and scalable software
              solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className={`font-semibold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              Quick Links
            </h3>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link)}
                    className={`transition-colors duration-300 text-sm ${
                      isDark
                        ? 'text-gray-400 hover:text-emerald-400'
                        : 'text-gray-600 hover:text-emerald-600'
                    }`}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3
              className={`font-semibold mb-4 ${
                isDark ? 'text-white' : 'text-gray-900'
              }`}
            >
              Let's Connect
            </h3>

            <p
              className={`text-sm mb-4 ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
            >
              Interested in working together or discussing technology?
              Feel free to reach out.
            </p>

            <div className="flex gap-4">
              {socialLinks.map(({ name, url, icon: Icon }) => (
                <a
                  key={name}
                  href={url}
                  aria-label={name}
                  title={name}
                  target={name === 'Email' ? undefined : '_blank'}
                  rel={name === 'Email' ? undefined : 'noopener noreferrer'}
                  className={`p-3 rounded-lg transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? 'bg-gray-800 text-gray-300 hover:text-emerald-400 hover:bg-gray-700'
                      : 'bg-gray-100 text-gray-700 hover:text-emerald-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className={`border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 ${
            isDark ? 'border-gray-800' : 'border-gray-200'
          }`}
        >
          <p
            className={`text-sm text-center ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <p
            className={`text-sm flex items-center gap-2 ${
              isDark ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Designed and developed with
            <Heart size={16} className="text-red-500 fill-red-500" />
            using React & Tailwind CSS
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
