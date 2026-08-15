"use client";

import React from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';

const IconCloud = dynamic(
  () => import('@/components/ui/interactive-icon-cloud').then((mod) => mod.IconCloud),
  { ssr: false }
);

// Tech skill slugs matching Jam Muhammad Yousuf's resume
const resumeSkillSlugs = [
  "javascript",
  "typescript",
  "react",
  "nextdotjs",
  "tailwindcss",
  "flutter",
  "nodedotjs",
  "express",
  "nestjs",
  "jsonwebtokens",
  "postgresql",
  "mongodb",
  "mysql",
  "drizzle",
  "git",
  "github",
  "docker",
  "swagger",
  "vercel",
  "html5",
  "css3",
  "supabase",
  "socketdotio",
  "amazonwebservices"
];

const skillCategories = [
  {
    title: "Languages & Core",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"]
  },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "Flutter"]
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT", "RBAC", "Socket.IO"]
  },
  {
    title: "Databases & ORMs",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Drizzle ORM", "Supabase"]
  },
  {
    title: "DevOps & Tools",
    skills: ["Git", "GitHub", "Docker", "Swagger", "Vercel", "AWS"]
  }
];

const Skills = () => {
    return (
        <section id="skills" className="relative z-20 bg-black py-28 px-4 md:px-12 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl md:text-6xl font-bold mb-12 text-center"
                >
                    Technical Skills & Technologies
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Interactive 3D Icon Cloud */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 relative flex items-center justify-center overflow-hidden p-4 bg-transparent border-0 shadow-none"
                    >
                        <div className="w-full max-w-lg">
                            <IconCloud iconSlugs={resumeSkillSlugs} />
                        </div>
                    </motion.div>

                    {/* Skill Categories & Badges */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-6 space-y-6"
                    >
                        {skillCategories.map((category, idx) => (
                            <div key={idx} className="bg-[#1c1c1c] p-6 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-colors">
                                <h3 className="text-xl font-semibold mb-3 text-blue-400">{category.title}</h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, sIdx) => (
                                        <span
                                            key={sIdx}
                                            className="px-3 py-1.5 bg-white/5 border border-white/10 text-gray-300 text-xs font-medium rounded-lg hover:border-blue-500/40 hover:text-white hover:bg-blue-500/10 transition-all duration-200"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
