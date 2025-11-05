import React from "react";
import { motion } from "framer-motion";
import { Users, Lightbulb, Target, Rocket } from "lucide-react";

const AboutUs = () => {
  const teamCards = [
    {
      title: "Our Vision",
      desc: "To revolutionize education by blending technology, creativity, and real-world problem solving — empowering learners to grow beyond limits.",
      icon: Lightbulb,
      img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Our Mission",
      desc: "To make industry-ready education accessible, affordable, and interactive — helping students and professionals master modern technologies.",
      icon: Target,
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Our Team",
      desc: "A passionate team of engineers, designers, and educators working together to redefine the way people learn and build careers.",
      icon: Users,
      img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Our Future",
      desc: "Expanding into AI-driven learning, global mentorship, and personalized learning paths to reach millions of learners worldwide.",
      icon: Rocket,
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section className="bg-gray-950 text-gray-300 min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* ===== Header Section ===== */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">
            About <span className="text-indigo-400">CodeNeuron</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            At CodeNeuron SoftTech, we believe learning should be interactive, accessible, and deeply
            rewarding. We aim to build a future where anyone can upskill with confidence — anywhere,
            anytime.
          </p>
        </motion.div>

        {/* ===== Image Card Section ===== */}
        <div className="grid md:grid-cols-2 gap-10">
          {teamCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 shadow-lg hover:shadow-indigo-500/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-t-2xl">
                <img
                  src={card.img}
                  alt={card.title}
                  className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Overlay Text */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <card.icon className="h-6 w-6 text-indigo-400" />
                  <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                </div>
                <p className="text-gray-400 leading-relaxed">{card.desc}</p>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 blur-3xl transition-all duration-500" />
            </motion.div>
          ))}
        </div>

        {/* ===== Core Values Section ===== */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-24 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-indigo-400">Core Values</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto mb-10">
            We operate with a commitment to innovation, integrity, and impact. Our goal is to
            inspire creativity and enable learners to transform their potential into real-world
            success.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {["Innovation", "Integrity", "Accessibility", "Impact"].map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-gray-900 border border-gray-800 rounded-xl py-6 px-4 shadow-md hover:shadow-indigo-500/30 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-white">{value}</h3>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ===== Footer Text ===== */}
        <div className="mt-20 text-center text-gray-500 text-sm border-t border-gray-800 pt-6">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">CodeNeuron SoftTech</span>. Building Future
            Innovators.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
