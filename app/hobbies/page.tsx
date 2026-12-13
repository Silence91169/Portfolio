"use client";

import React from "react";
import { motion } from "framer-motion";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import { navItems } from "@/data";
import Footer from "@/components/Footer";

const HobbiesPage = () => {
  const hobbies = [
    {
      title: "Competitive Programming",
      desc: "I enjoy solving algorithmic problems and using contest practice to sharpen implementation speed and correctness.",
      icon: "💻",
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Sports & Fitness",
      desc: "A regular at the gym and field. Coming from a military background, physical fitness is a lifestyle.",
      icon: "🏀",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Strategic Gaming",
      desc: "I enjoy games that require tactical thinking and quick decision making, much like real-world problem solving.",
      icon: "🎮",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Exploring Tech",
      desc: "Always tinkering with new frameworks, 3D libraries, and system designs to stay ahead in the tech game.",
      icon: "🚀",
      color: "from-cyan-500 to-blue-500"
    }
  ];

  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems} />
        
        <div className="py-20 mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="heading"
          >
            My <span className="text-purple">Hobbies</span> & Interests
          </motion.h1>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
            {hobbies.map((hobby, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group p-1 rounded-3xl overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${hobby.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
                <div className="relative p-8 bg-black-200 rounded-[22px] h-full border border-white/[0.1] group-hover:border-white/[0.2] transition-colors">
                  <div className="text-5xl mb-6 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300 inline-block">
                    {hobby.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{hobby.title}</h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {hobby.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-24 p-12 rounded-3xl bg-gradient-to-r from-purple/10 to-blue-500/10 border border-white/[0.1] text-center"
          >
            <h2 className="text-3xl font-bold text-white mb-6 italic">
              &ldquo;Balance is not something you find, it&apos;s something you create.&rdquo;
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Beyond the screen and the code, I believe in a holistic approach to life—where physical strength, mental sharpness, and creative passion coexist.
            </p>
          </motion.div>
        </div>

        <Footer />
      </div>
    </main>
  );
};

export default HobbiesPage;
