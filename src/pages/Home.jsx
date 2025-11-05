import React from "react";
import Hero from "@/components/Hero";
import ExploreEcosystem from "@/components/ExploreEcosystem";

const Home = () => {
  return (
    <main className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-500">
      {/* ✅ Hero Section */}
      <Hero />

      {/* ✅ Explore Ecosystem Section */}
      <ExploreEcosystem />

      {/* ✅ Footer Placeholder */}
      {/* <footer className="py-10 text-center border-t border-gray-200 dark:border-gray-700 mt-10">
        <p className="text-gray-600 dark:text-gray-400 text-sm">
          © {new Date().getFullYear()} CodeNeuron. All rights reserved.
        </p>
      </footer> */}
    </main>
  );
};

export default Home;
