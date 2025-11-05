import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Clock, UserCheck, Briefcase, Award, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ApplicationTracker = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(1);

  // Simulate live stage progression (demo purpose)
  useEffect(() => {
    const interval = setInterval(() => {
      setStage((prev) => (prev < 5 ? prev + 1 : 5));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const stages = [
    { id: 1, title: "Under Review", icon: <Clock className="w-6 h-6" /> },
    { id: 2, title: "Technical Interview", icon: <UserCheck className="w-6 h-6" /> },
    { id: 3, title: "HR Discussion", icon: <Briefcase className="w-6 h-6" /> },
    { id: 4, title: "Offer Stage", icon: <Award className="w-6 h-6" /> },
    { id: 5, title: "Hired 🎉", icon: <CheckCircle className="w-6 h-6" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 flex flex-col items-center justify-center text-gray-200 px-6">
      <motion.div
        className="bg-gray-900/80 backdrop-blur-md border border-gray-800 rounded-2xl shadow-2xl p-10 w-full max-w-3xl text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-3xl font-bold text-white mb-6">Application Progress</h1>
        <p className="text-gray-400 mb-10">
          Keep an eye on your journey with <span className="text-indigo-400">CodeNeuron</span>.  
          The status will update automatically as you progress.
        </p>

        <div className="relative flex flex-col sm:flex-row justify-between items-center gap-8 sm:gap-4">
          {stages.map((s, index) => (
            <motion.div
              key={s.id}
              className="flex flex-col items-center text-center relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 }}
            >
              <div
                className={`rounded-full p-4 border-2 ${
                  s.id <= stage
                    ? "border-green-400 bg-green-500/20 text-green-400 shadow-[0_0_15px_#22c55e]"
                    : "border-gray-700 text-gray-500"
                }`}
              >
                {s.icon}
              </div>
              <p
                className={`mt-3 font-semibold ${
                  s.id <= stage ? "text-green-400" : "text-gray-500"
                }`}
              >
                {s.title}
              </p>
              {index < stages.length - 1 && (
                <div
                  className={`absolute sm:top-5 sm:left-[calc(50%+40px)] sm:w-[120px] sm:h-[3px] top-[calc(100%+5px)] left-1/2 transform -translate-x-1/2 sm:translate-x-0 sm:-translate-y-1/2 ${
                    s.id < stage ? "bg-green-400" : "bg-gray-700"
                  }`}
                ></div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          {stage < 5 ? (
            <p className="text-gray-400">
              Your application is currently in the{" "}
              <span className="text-indigo-400 font-semibold">{stages[stage - 1].title}</span> stage.
            </p>
          ) : (
          
            <p className="text-green-400 font-bold text-xl">  
            <br></br>
                🎉 Congratulations! You’re Hired!
            
            </p>
                  
          )}
        </motion.div>

        <div className="mt-10">
            <br></br>
            <br></br>
          <button
            onClick={() => navigate("/careers")}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition-all"
          >
            <Home className="w-4 h-4" /> Back to Careers
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ApplicationTracker;
