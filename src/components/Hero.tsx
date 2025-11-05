import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { TrendingUp, BookOpen, Users, Briefcase } from "lucide-react";
import heroImage from "@/assets/image.png";
import { useNavigate } from "react-router-dom";
// remove: import Typewriter from "typewriter-effect";

const stats = [
  { icon: TrendingUp, value: "100%", label: "Client Satisfaction" },
  { icon: BookOpen, value: "30+", label: "Different Courses" },
  { icon: Users, value: "1000+", label: "Career Transitions" },
  { icon: Briefcase, value: "400+", label: "Hiring Partners" },
];

/* ---------- InlineTypewriter (small, reliable, inline) ---------- */
const InlineTypewriter = ({
  words = [],
  typingSpeed = 75,
  deletingSpeed = 50,
  pause = 1000,
  className = "",
  cursor = true,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // typing / deleting effect
  useEffect(() => {
    if (!words.length) return;

    // finished typing current word
    if (!deleting && subIndex === words[wordIndex].length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }

    // finished deleting
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (deleting ? -1 : 1));
    }, deleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  // blink cursor
  useEffect(() => {
    if (!cursor) return;
    const id = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(id);
  }, [cursor]);

  const display = words[wordIndex].substring(0, subIndex);

  return (
    // keep inline so it never forces a newline
    <span className={`inline font-mono ${className}`} aria-live="polite">
      {display}
      {cursor && <span className="inline-block ml-1" style={{ opacity: blink ? 1 : 0 }}>|</span>}
    </span>
  );
};
/* ---------------------------------------------------------------- */

const Hero = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    navigate("/courses");
  };
  const handelCareers = () => {
    navigate("/careers");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-indigo-600 via-purple-600 to-indigo-700 text-white dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
      <div className="container mx-auto px-6 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* ---------- Text Section ---------- */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Learning with <span className="text-yellow-300">CodeNeuron</span> made{" "}
                <br />
                <span className="font-montserrat text-white">
                  &lt;
                  <span className="text-pink-400">
                    {/* <-- InlineTypewriter used here so it remains inline */}
                    <InlineTypewriter
                      words={["Affordable", "Educative", "Innovative"]}
                      typingSpeed={100}
                      deletingSpeed={75}
                      pause={1200}
                      className="text-white md:text-6xl font-extrabold font-mono"
                      cursor={true}
                    />
                  </span>
                  /&gt;
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/90 max-w-xl mx-auto lg:mx-0">
                Take your career to the next level with industry-ready programs.  
                An entire learning ecosystem designed to make education interactive, fun, and career-focused.
              </p>
            </div>

            <Button
              size="lg"
              onClick={handleExploreClick}
              className="text-lg px-8 bg-white text-indigo-700 font-semibold hover:bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-md border border-white/20 text-center hover:bg-white/20 transition-all duration-300 hover:text-white mr-6"
            >
              Explore Courses
            </Button>
            <Button
              size="lg"
              onClick={handelCareers}
              className="text-lg px-8 bg-white text-indigo-700 font-semibold hover:bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-md border border-white/20 text-center hover:bg-white/20 transition-all duration-300 hover:text-white"
            >
              Careers
            </Button>
          </div>

          {/* ---------- Hero Image ---------- */}
          <div className="relative flex justify-center">
            <div className="relative rounded-full overflow-hidden aspect-square max-w-md shadow-2xl border-4 border-white/20">
              <img
                src={heroImage}
                alt="Student learning with CodeNeuron"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ---------- Stats Section ---------- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 shadow-md border border-white/20 text-center hover:bg-white/20 transition-all duration-300"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="p-3 rounded-full bg-white/20">
                  <stat.icon className="h-8 w-8 text-yellow-300" />
                </div>
                <div>
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-white/80 mt-1">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
