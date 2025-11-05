import { BookOpen, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const socialLinks = [
    { Icon: Facebook, color: "hover:text-blue-500", url: "#" },
    { Icon: Twitter, color: "hover:text-sky-400", url: "#" },
    { Icon: Instagram, color: "hover:text-pink-500", url: "#" },
    { Icon: Linkedin, color: "hover:text-blue-600", url: "#" },
    { Icon: Youtube, color: "hover:text-red-500", url: "#" },
  ];

  const courses = ["Engineering", "Medical", "Management", "Law", "Design"];
  const exams = ["JEE Main", "NEET UG", "CAT", "CLAT", "GATE"];
  const companyLinks = [
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms of Service", path: "/terms" },
    { name: "Careers", path: "/careers" },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        {/* ==== GRID SECTION ==== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* ==== Brand Section ==== */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-6 w-6 text-indigo-400" />
              <span className="text-xl font-bold text-white">Code Neuron</span>
            </div>
            <p className="text-sm text-gray-400 mb-5 leading-relaxed">
              Your trusted companion for discovering the best colleges, courses, and career paths
              to achieve your dreams.
            </p>

            <div className="flex gap-4">
              {socialLinks.map(({ Icon, color, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-gray-400 ${color} transition-all duration-300 transform hover:scale-110`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* ==== Popular Courses ==== */}
          <div>
            <h3 className="font-semibold text-white mb-4">Popular Courses</h3>
            <ul className="space-y-2 text-sm">
              {courses.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ==== Top Exams ==== */}
          <div>
            <h3 className="font-semibold text-white mb-4">Top Exams</h3>
            <ul className="space-y-2 text-sm">
              {exams.map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ==== Company Section ==== */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              {companyLinks.map(({ name, path }, i) => (
                <li key={i}>
                  <Link
                    to={path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors duration-300"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ==== COPYRIGHT SECTION ==== */}
        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">Code Neuron</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
