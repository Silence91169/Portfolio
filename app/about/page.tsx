"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import { navItems } from "@/data";
import Footer from "@/components/Footer";

const AboutPage = () => {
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
            About <span className="text-purple">Me</span>
          </motion.h1>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10 mt-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1 text-white text-lg leading-relaxed space-y-6"
            >
              <p>
                I am <span className="text-purple font-bold">Shitanshu Kumar Singh</span>, a B.Tech Computer Science student at <span className="font-semibold">Newton School of Technology</span>. My journey into the world of technology is driven by a passion for solving complex problems through elegant code.
              </p>
              <p>
                My current work spans quantitative research, ML inference, web products, and networked systems. Across those domains, I care about reproducibility, defensive failure handling, and evidence that another engineer can verify.
              </p>
              <p>
                I also practice data structures and algorithms through competitive programming. My current LeetCode and Codeforces records are linked from the footer so the official platforms remain the source of truth.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex-1 flex justify-center"
            >
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-purple/50 shadow-2xl shadow-purple/20">
                  <Image
                    src="/sk.webp" 
                    alt="Shitanshu Kumar Singh"
                    fill
                    sizes="(min-width: 768px) 20rem, 16rem"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
            </motion.div>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Vision", desc: "Build useful systems whose behavior and limits are easy to inspect.", icon: "🎯" },
              { title: "Method", desc: "Understand, improve, test, audit, and document.", icon: "🚀" },
              { title: "Values", desc: "Integrity, collaboration, and continuous learning.", icon: "💎" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl border border-white/[0.1] bg-black-200 hover:border-purple/50 transition-colors group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
};

export default AboutPage;
