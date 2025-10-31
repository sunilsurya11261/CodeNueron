import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Code,
  Smartphone,
  Palette,
  Cloud,
  Megaphone,
  Shield,
  ArrowLeft,
  Trophy,
  Clock,
  Smile,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

const serviceData = {
  "app-development": {
    title: "App Development",
    description:
      "We build high-performance Android and iOS apps using React Native, Flutter, and Kotlin. Our focus is on user experience, smooth performance, and modern UI for scalable mobile apps.",
    details: [
      "Cross-platform Android & iOS apps",
      "React Native and Flutter expertise",
      "Backend integration with Node.js or Spring Boot",
      "App Store & Play Store deployment support",
    ],
    icon: <Smartphone className="h-10 w-10 text-blue-500" />,
    badge: "Cross Platform",
    image:
      "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  "web-development": {
    title: "Web Development",
    description:
      "We develop fast, secure, and responsive web apps using React, Angular, and Spring Boot. Our team ensures smooth UI, strong backend, and reliable deployment pipelines.",
    details: [
      "Frontend: React, Angular, Vue",
      "Backend: Node.js, Spring Boot",
      "JWT Authentication & API Security",
      "Deploy on AWS, Vercel, or Render",
    ],
    icon: <Code className="h-10 w-10 text-green-500" />,
    badge: "Full Stack",
    image:
      "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  "ui-ux-design": {
    title: "UI/UX Design",
    description:
      "We design intuitive, modern, and visually stunning interfaces that focus on user satisfaction. From wireframes to prototypes, our design process ensures clarity and creativity.",
    details: [
      "Wireframing & Prototyping (Figma, XD)",
      "Responsive & Interactive UI Design",
      "Design Systems & Accessibility",
      "User-centric workflow",
    ],
    icon: <Palette className="h-10 w-10 text-pink-500" />,
    badge: "Creative Design",
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  "cloud-deployment": {
    title: "Cloud Deployment",
    description:
      "We provide secure, scalable, and cost-effective cloud services using AWS, Azure, and Google Cloud. From setup to automation, we help your business grow seamlessly.",
    details: [
      "AWS, Azure, and GCP expertise",
      "CI/CD pipeline setup",
      "Serverless and containerized apps",
      "Cloud cost optimization",
    ],
    icon: <Cloud className="h-10 w-10 text-sky-500" />,
    badge: "Cloud Infra",
    image:
      "https://images.pexels.com/photos/267614/pexels-photo-267614.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  "digital-marketing": {
    title: "Digital Marketing",
    description:
      "We drive growth and visibility through strategic marketing — SEO, social media, and paid campaigns that deliver measurable results.",
    details: [
      "SEO optimization and Google Ads",
      "Social media branding & engagement",
      "Email and influencer marketing",
      "Analytics & performance tracking",
    ],
    icon: <Megaphone className="h-10 w-10 text-yellow-500" />,
    badge: "Marketing",
    image:
      "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
  cybersecurity: {
    title: "Cybersecurity",
    description:
      "We safeguard your business from threats using end-to-end encryption, penetration testing, and real-time monitoring. Your safety is our priority.",
    details: [
      "Penetration testing and threat detection",
      "Cloud and network security",
      "Data encryption & compliance",
      "24/7 monitoring & response",
    ],
    icon: <Shield className="h-10 w-10 text-red-500" />,
    badge: "Security",
    image:
      "https://images.pexels.com/photos/5380643/pexels-photo-5380643.jpeg?auto=compress&cs=tinysrgb&w=1200",
  },
};

const ServiceDetails = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const service = serviceData[serviceId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [serviceId]);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold mb-4">Service Not Found</h2>
        <Button onClick={() => navigate("/services")}>Go Back</Button>
      </div>
    );
  }

  return (
    <section className="min-h-screen py-12 px-4 bg-gray-50 dark:bg-gray-900 transition-all duration-500">
      <div className="container mx-auto max-w-6xl">
        {/* ✅ Back to Home */}
        <div className="mb-6">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </Button>
        </div>

        {/* Header Section */}
        <Card className="p-10 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <motion.img
              src={service.image}
              alt={service.title}
              className="md:w-1/2 rounded-2xl shadow-md object-cover h-[350px]"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                {service.icon}
                <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                  {service.title}
                </h1>
                <Badge
                  variant="secondary"
                  className="text-sm dark:bg-gray-800 dark:text-gray-200"
                >
                  {service.badge}
                </Badge>
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
                {service.description}
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
                {service.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        {/* Other Services */}
        <div className="mt-20 space-y-20">
          {Object.entries(serviceData)
            .filter(([key]) => key !== serviceId)
            .map(([key, item], index) => (
              <motion.div
                key={key}
                className={`flex flex-col md:flex-row ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                } items-center gap-10`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    {item.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
                    {item.details.slice(0, 3).map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>

                <motion.img
                  src={item.image}
                  alt={item.title}
                  className="flex-1 rounded-2xl shadow-md hover:shadow-2xl transition-transform duration-300 hover:scale-105 object-cover max-h-[300px]"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                />
              </motion.div>
            ))}
        </div>

        {/* 🌟 Our Achievements Section */}
        <div className="mt-32 mb-16 text-center"> {/* <-- Increased spacing */}
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Our Achievements
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Trophy className="h-10 w-10 text-yellow-500 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                15+ Projects Delivered
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Successfully completed projects for startups and enterprises.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-10 w-10 text-blue-500 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                24/7 Support
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Always available for technical support and client queries.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Smile className="h-10 w-10 text-green-500 mb-3" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                100% Client Satisfaction
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                Delivering excellence with a focus on long-term relationships.
              </p>
            </div>
          </div>
        </div>

        {/* 📩 Contact Section */}
        <div className="p-10 mb-20 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold mb-4 text-center text-gray-900 dark:text-gray-100">
            Contact With Us
          </h2>
          <p className="text-center mb-8 max-w-2xl mx-auto text-gray-600 dark:text-gray-300">
            Have a project in mind? Our experts are ready to collaborate and bring your ideas to life.
            Fill out the form below, and we’ll reach out soon.
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <Input
              placeholder="Full Name"
              className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl border border-gray-300 dark:border-gray-600"
            />
            <Input
              placeholder="Email Address"
              className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl border border-gray-300 dark:border-gray-600"
            />
            <Input
              placeholder="Phone Number"
              className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl border border-gray-300 dark:border-gray-600 md:col-span-2"
            />
            <Textarea
              placeholder="Your Message..."
              className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-xl border border-gray-300 dark:border-gray-600 md:col-span-2"
            />
            <Button
              className="w-full md:col-span-2 bg-gray-900 hover:bg-white-800 text-white font-semibold py-2 rounded-xl"
              type="submit"
            >
              Send Message
            </Button>
          </form>
        </div>

        {/* 🧾 Professional Footer */}
        <footer className="py-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            © {new Date().getFullYear()} <span className="font-semibold text-gray-800 dark:text-gray-200">CodeNeuron SoftTech</span>. 
            All rights reserved.
          </p>
          {/* <p className="mt-2">
            Built with ❤️ using React, Tailwind, and Spring Boot.
          </p> */}
        </footer>
      </div>
    </section>
  );
};

export default ServiceDetails;
