import { useNavigate } from "react-router-dom";
import {
  Code,
  Smartphone,
  Palette,
  Cloud,
  Megaphone,
  Shield,
} from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    title: "App Development",
    description:
      "Custom Android and iOS mobile apps built using React Native, Flutter, and Kotlin — optimized for speed and scalability.",
    icon: <Smartphone className="h-8 w-8 text-blue-500" />,
    badge: "Cross Platform",
    link: "/services/app-development",
  },
  {
    title: "Web Development",
    description:
      "Responsive and high-performance web apps using React, Angular, and Spring Boot — built for modern businesses.",
    icon: <Code className="h-8 w-8 text-green-500" />,
    badge: "Full Stack",
    link: "/services/web-development",
  },
  {
    title: "UI/UX Design",
    description:
      "Crafting user-centered designs and prototypes for an exceptional digital experience across all platforms.",
    icon: <Palette className="h-8 w-8 text-pink-500" />,
    badge: "Creative",
    link: "/services/ui-ux-design", // ✅ fixed route (with dash)
  },
  {
    title: "Cloud Deployment",
    description:
      "Secure and scalable deployment on AWS, Azure, and Vercel with automated CI/CD pipelines and monitoring.",
    icon: <Cloud className="h-8 w-8 text-indigo-500" />,
    badge: "Scalable",
    link: "/services/cloud-deployment", // ✅ correct path
  },
  {
    title: "Digital Marketing",
    description:
      "Drive traffic and conversions with SEO, SEM, and social media strategies tailored to your business goals.",
    icon: <Megaphone className="h-8 w-8 text-yellow-500" />,
    badge: "Growth",
    link: "/services/digital-marketing",
  },
  {
    title: "Cybersecurity",
    description:
      "Comprehensive security audits, penetration testing, and 24/7 monitoring to protect your business data.",
    icon: <Shield className="h-8 w-8 text-red-500" />,
    badge: "Secure",
    link: "/services/cybersecurity", // ✅ correct path
  },
];

const OurServices = () => {
  const navigate = useNavigate();

  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-b from-white to-gray-50 
                 dark:from-gray-900 dark:to-gray-950 transition-colors duration-500"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4 
                       bg-clip-text text-transparent 
                       bg-gradient-to-r from-indigo-600 to-purple-600 
                       dark:from-indigo-400 dark:to-purple-500"
          >
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            We deliver cutting-edge digital solutions to help your business
            innovate, scale, and succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              onClick={() => navigate(service.link)}
              className="relative overflow-hidden border border-gray-200 dark:border-gray-700 
                         hover:border-indigo-400 hover:shadow-xl transition-all duration-300 
                         rounded-2xl group bg-white dark:bg-gray-900 flex flex-col 
                         cursor-pointer"
            >
              <div
                className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              <div className="relative z-10 flex flex-col flex-grow p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge
                    variant="secondary"
                    className="text-xs font-medium dark:bg-gray-800 dark:text-gray-200"
                  >
                    {service.badge}
                  </Badge>
                  <div
                    className="bg-indigo-50 dark:bg-indigo-900/30 p-2 rounded-full 
                               group-hover:scale-110 transition-transform duration-300"
                  >
                    {service.icon}
                  </div>
                </div>

                <CardTitle className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                  {service.title}
                </CardTitle>

                <CardDescription className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {service.description}
                </CardDescription>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
