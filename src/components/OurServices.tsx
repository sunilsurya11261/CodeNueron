import { useNavigate } from "react-router-dom";
import {
  Code,
  Smartphone,
  Palette,
  Cloud,
  Megaphone,
  Shield,
} from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "App Development",
    description:
      "Custom Android and iOS apps built using React Native, Flutter, and Kotlin — optimized for speed and scalability.",
    icon: Smartphone,
    badge: "Cross Platform",
    gradient: "from-sky-200 via-blue-200 to-indigo-200",
    glow: "shadow-blue-200/40",
    link: "/services/app-development",
  },
  {
    title: "Web Development",
    description:
      "Responsive, high-performance web apps using React, Angular, and Spring Boot — built for modern businesses.",
    icon: Code,
    badge: "Full Stack",
    gradient: "from-green-200 via-emerald-200 to-teal-200",
    glow: "shadow-green-200/40",
    link: "/services/web-development",
  },
  {
    title: "UI/UX Design",
    description:
      "Crafting user-centered designs and prototypes for an exceptional digital experience across all platforms.",
    icon: Palette,
    badge: "Creative",
    gradient: "from-pink-200 via-fuchsia-200 to-purple-200",
    glow: "shadow-pink-200/40",
    link: "/services/ui-ux-design",
  },
  {
    title: "Cloud Deployment",
    description:
      "Secure and scalable deployments on AWS, Azure, and Vercel with automated CI/CD pipelines and monitoring.",
    icon: Cloud,
    badge: "Scalable",
    gradient: "from-indigo-200 via-blue-200 to-purple-200",
    glow: "shadow-indigo-200/40",
    link: "/services/cloud-deployment",
  },
  {
    title: "Digital Marketing",
    description:
      "Drive traffic and conversions with SEO, SEM, and social strategies tailored to your business goals.",
    icon: Megaphone,
    badge: "Growth",
    gradient: "from-yellow-200 via-orange-200 to-pink-200",
    glow: "shadow-yellow-200/40",
    link: "/services/digital-marketing",
  },
  {
    title: "Cybersecurity",
    description:
      "Comprehensive security audits, penetration testing, and 24/7 monitoring to protect your business data.",
    icon: Shield,
    badge: "Secure",
    gradient: "from-rose-200 via-red-200 to-orange-200",
    glow: "shadow-rose-200/40",
    link: "/services/cybersecurity",
  },
];

const OurServices = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-sky-50 to-blue-50 text-gray-900 overflow-hidden">
      <div className="container mx-auto px-6">
        {/* ----- Section Header ----- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight text-blue-800">
            Our <span className="text-sky-600">Services</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Empowering innovation through technology — from development to deployment.
          </p>
        </div>

        {/* ----- Services Grid ----- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                onClick={() => navigate(service.link)}
                className={`relative overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-md hover:shadow-xl ${service.glow} hover:-translate-y-2 transition-all duration-500 group cursor-pointer`}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-40 group-hover:opacity-50 transition-opacity duration-500 rounded-2xl`}
                ></div>

                <div className="relative z-10 p-6 flex flex-col h-full">
                  {/* Header section */}
                  <div className="flex items-center justify-between mb-4">
                    <Badge
                      variant="secondary"
                      className="text-xs font-semibold bg-sky-100 text-blue-700 border border-blue-200"
                    >
                      {service.badge}
                    </Badge>
                    <div
                      className={`p-3 rounded-full bg-gradient-to-r ${service.gradient} text-blue-800 shadow-sm group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <CardTitle className="text-xl font-semibold mb-2 text-gray-900">
                    {service.title}
                  </CardTitle>
                  <p className="text-sm text-gray-600 leading-relaxed flex-grow">
                    {service.description}
                  </p>

                  {/* Glossy Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(service.link);
                    }}
                    className="mt-6 inline-block bg-gradient-to-r from-sky-300 via-blue-400 to-sky-500 text-white px-5 py-2 rounded-full font-semibold text-sm shadow-md hover:shadow-sky-400/50 hover:from-sky-400 hover:to-blue-400 active:scale-95 transition-all border border-sky-100"
                  >
                    Explore →
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Decorative glows */}
      <div className="absolute -top-32 left-1/2 w-96 h-96 bg-sky-200/30 blur-3xl rounded-full -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-200/30 blur-3xl rounded-full"></div>
    </section>
  );
};

export default OurServices;
