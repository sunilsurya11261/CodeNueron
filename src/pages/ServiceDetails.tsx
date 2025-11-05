import { useEffect, useState } from "react";
import {
  Code,
  Smartphone,
  Palette,
  Cloud,
  Megaphone,
  Shield,
  Trophy,
  Clock,
  Smile,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const serviceData = [
  {
    id: "app-development",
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
  {
    id: "web-development",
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
  {
    id: "ui-ux-design",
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
  {
    id: "cloud-deployment",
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
  {
    id: "digital-marketing",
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
  {
    id: "cybersecurity",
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
];

const ServiceDetails = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:9090/api/contact", formData);
      toast.success("Message sent successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again later.");
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <section className="min-h-screen py-12 px-4 bg-gray-50 dark:bg-gray-900 transition-all duration-500">
      <div className="container mx-auto max-w-6xl">
        {/* ✅ Back Button */}
        <div className="mb-6">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            className="flex items-center gap-2 text-gray-700 dark:text-gray-200 hover:text-indigo-600"
          >
            <ArrowLeft className="h-5 w-5" /> Back to Home
          </Button>
        </div>

        {/* ✅ All Services */}
        <h1 className="text-4xl font-bold text-center mb-12">Our Services</h1>

        <div className="space-y-20">
          {serviceData.map((service, index) => (
            <motion.div
              key={service.id}
              className={`flex flex-col md:flex-row ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              } items-center gap-10`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.img
                src={service.image}
                alt={service.title}
                className="md:w-1/2 rounded-2xl shadow-lg hover:shadow-2xl transition-transform duration-300 hover:scale-105 object-cover max-h-[350px]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  {service.icon}
                  <h2 className="text-3xl font-bold">{service.title}</h2>
                  <Badge variant="secondary">{service.badge}</Badge>
                </div>
                <p className="text-gray-600 mb-4 text-lg leading-relaxed">
                  {service.description}
                </p>
                <ul className="list-disc list-inside space-y-2">
                  {service.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ✅ Achievements */}
        <div className="mt-32 mb-16 text-center">
          <h2 className="text-3xl font-bold mb-6">Our Achievements</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <Trophy className="h-10 w-10 text-yellow-500 mb-3" />
              <h3 className="text-xl font-semibold">15+ Projects Delivered</h3>
              <p>Successfully completed projects for startups and enterprises.</p>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-10 w-10 text-blue-500 mb-3" />
              <h3 className="text-xl font-semibold">24/7 Support</h3>
              <p>Always available for technical support and client queries.</p>
            </div>
            <div className="flex flex-col items-center">
              <Smile className="h-10 w-10 text-green-500 mb-3" />
              <h3 className="text-xl font-semibold">100% Client Satisfaction</h3>
              <p>Delivering excellence with long-term relationships.</p>
            </div>
          </div>
        </div>

        {/* ✅ Contact Section with Image */}
        <div className="p-10 mb-20 rounded-2xl bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold mb-4 text-center">Contact With Us</h2>
          <p className="text-center mb-12 max-w-2xl mx-auto text-gray-600">
            Have a project in mind? Fill out the form below and we’ll reach out soon.
          </p>

          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Left SVG Image */}
            <motion.img
              src="https://ineuron.ai/images/contactUs/employeesHelpingCustomers.svg"
              alt="Contact Illustration"
              className="w-full md:w-1/2 max-h-[400px] object-contain"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            />

            {/* Right Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full"
            >
              <Input
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
              <Input
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
              />
              <Input
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="md:col-span-2"
              />
              <Textarea
                name="message"
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleChange}
                className="md:col-span-2"
              />
              <Button
                type="submit"
                className="w-full md:col-span-2 bg-gray-900 text-white py-2 rounded-xl hover:bg-gray-800"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* ✅ Footer */}
        <footer className="py-8 border-t text-center text-sm text-gray-600">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold">CodeNeuron SoftTech</span>. All rights reserved.
          </p>
        </footer>
      </div>
    </section>
  );
};

export default ServiceDetails;
