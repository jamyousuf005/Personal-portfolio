"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Full Stack Developer Intern",
        company: "SCENTICO",
        location: "Remote",
        period: "October 2025 - December 2025",
        description: "Built a scalable e-commerce platform with Next.js and TypeScript, featuring optimized search, infinite scroll, modular React components, and a responsive UI with Shadcn UI, Tailwind CSS, and dynamic carousels for seamless cross-device experience.",
        skills: ["Next.js", "TypeScript", "Shadcn UI", "Tailwind CSS"]
    },
    {
        role: "MERN Stack Developer Intern",
        company: "New Ora-Tec",
        location: "Onsite",
        period: "July 2025 - August 2025",
        description: "Developed a POS web application with JWT authentication and structured Node.js/Express APIs for Products, Purchases, Sales, and Accounts, enabling secure and efficient operations.",
        skills: ["MERN Stack", "JWT", "Node.js", "Express"]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="relative z-20 bg-transparent py-24 px-4 md:px-12 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-bold mb-16 text-center"
                >
                    Experience
                </motion.h2>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="flex flex-col md:flex-row gap-8 md:gap-16 border-l-2 border-white/10 pl-8 md:pl-12 relative"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full" />

                            <div className="md:w-1/3">
                                <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                                <p className="text-gray-400 mt-1">{exp.role}</p>
                                <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 uppercase tracking-widest">
                                    <span>{exp.period}</span>
                                    <span>•</span>
                                    <span>{exp.location}</span>
                                </div>
                            </div>

                            <div className="md:w-2/3">
                                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                    {exp.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {exp.skills.map(skill => (
                                        <span key={skill} className="px-3 py-1 bg-white/5 text-sm text-gray-400 rounded-md border border-white/5">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
