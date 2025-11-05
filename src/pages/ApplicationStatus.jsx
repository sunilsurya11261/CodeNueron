import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Briefcase, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ApplicationStatus = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 flex items-center justify-center text-gray-200 px-6">
      <motion.div
        className="bg-gray-900/80 backdrop-blur-md border border-gray-800 rounded-2xl shadow-2xl p-10 max-w-lg w-full text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="flex justify-center mb-6"
          initial={{ rotate: -20, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, delay: 0.2 }}
        >
          <CheckCircle className="w-20 h-20 text-green-500 drop-shadow-[0_0_10px_#22c55e]" />
        </motion.div>

        <h1 className="text-3xl font-bold text-white mb-3">
          Application Submitted Successfully!
        </h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Thank you for applying to <span className="text-indigo-400">CodeNeuron</span>.  
          Our HR team will review your resume, and if your profile matches,  
          we’ll reach out soon for the next steps.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("/careers")}
            className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-lg transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Careers
          </button>

          <button
            onClick={() =>  navigate("/application-tracker")}
            className="flex items-center justify-center gap-2 border border-indigo-600 text-indigo-400 hover:bg-indigo-600/10 px-6 py-3 rounded-lg transition-all"
          >
            <Briefcase className="w-4 h-4" /> View My Application
          </button>
        </div>

        <motion.div
          className="mt-10 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
            <br></br>  <br></br>
          <p>© {new Date().getFullYear()} <span className="text-white font-semibold">CodeNeuron</span> SoftTech. All Rights Reserved.</p>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ApplicationStatus;
