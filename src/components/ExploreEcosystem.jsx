import { Rocket, Laptop, Code, Users, Globe, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: Laptop,
    title: "Learning Platform",
    description:
      "Access in-depth courses and interactive lessons to build real-world skills.",
    color: "text-yellow-300",
    link: "/courses",
  },
  {
    icon: Code,
    title: "Online Code Lab",
    description:
      "Write, test, and execute code instantly with a real-time compiler and cloud storage.",
    color: "text-green-300",
    link: "/code-lab",
  },
  {
    icon: Users,
    title: "Community & Forums",
    description:
      "Connect with learners and mentors — collaborate, discuss, and grow together.",
    color: "text-pink-300",
    link: "/chatroom",
  },
  {
    icon: Globe,
    title: "Global Opportunities",
    description:
      "Discover internships, projects, and tech roles around the world.",
    color: "text-orange-300",
    link: "/global",
  },
  {
    icon: Rocket,
    title: "Career Launchpad",
    description:
      "Get mentorship, resume reviews, and interview prep to boost your career.",
    color: "text-blue-300",
    link: "/careers",
  },
  {
    icon: Brain,
    title: "AI Innovation Hub",
    description:
      "Experiment with AI — join hackathons, explore models, and build projects.",
    color: "text-purple-300",
    link: "/ai",
  },
];

const ExploreEcosystem = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-600 via-purple-600 to-indigo-700 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white py-24 transition-colors duration-700">
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* ---------- Section Header ---------- */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
          Explore Our <span className="text-yellow-300">Ecosystem</span>
        </h2>
        <p className="text-white/80 text-lg mb-16 max-w-2xl mx-auto">
          Dive into the CodeNeuron ecosystem — learn, practice, collaborate, and
          innovate with technology.
        </p>

        {/* ---------- Feature Cards ---------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                onClick={() => navigate(feature.link)}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-md border border-white/20 
                           text-center hover:bg-white/20 dark:hover:bg-gray-800/30 transition-all 
                           duration-300 hover:-translate-y-2 cursor-pointer group"
              >
                <div className="flex flex-col items-center gap-4">
                  {/* Icon */}
                  <div className="p-4 rounded-full bg-white/20 group-hover:bg-white/30 transition-all duration-300">
                    <Icon className={`h-8 w-8 ${feature.color}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-semibold text-white group-hover:text-yellow-300 transition-colors duration-300">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/80 text-sm leading-relaxed mb-6 max-w-xs mx-auto">
                    {feature.description}
                  </p>

                  {/* Button */}
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(feature.link);
                    }}
                    className="px-6 py-2 text-sm font-semibold rounded-full 
                               bg-white text-indigo-700 hover:bg-indigo-100
                               transition-all duration-300"
                  >
                    Explore →
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ---------- Background Glow Effects ---------- */}
      <div className="absolute -top-20 left-1/2 w-96 h-96 bg-pink-400/30 blur-3xl rounded-full -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-indigo-400/30 blur-3xl rounded-full"></div>
    </section>
  );
};

export default ExploreEcosystem;
