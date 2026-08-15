"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "Trainee Engineer - Full Stack",
        company: "ZETSOL Technologies",
        location: "Onsite",
        period: "June 2026 - July 2026",
        description: "Developed scalable REST APIs using NestJS, TypeScript, PostgreSQL, and Drizzle ORM for emergency incident reporting, real-time mapping, geo-spatial hotspots, and automated admin workflows, while implementing JWT authentication, RBAC, audit logging, and Swagger documentation.",
        skills: ["NestJS", "TypeScript", "PostgreSQL", "Drizzle ORM", "JWT", "RBAC", "Swagger"]
    },
    {
        role: "Full Stack Developer Intern",
        company: "SCENTICO",
        location: "Remote",
        period: "December 2025 - February 2026",
        description: "Built a production-ready e-commerce application using Next.js and TypeScript, implementing optimized search across 350+ products, infinite scrolling, and responsive UI improvements.",
        skills: ["Next.js", "TypeScript", "Shadcn UI", "Tailwind CSS", "Infinite Scroll"]
    },
    {
        role: "MERN Stack Developer Intern",
        company: "New Ora-Tec",
        location: "Onsite",
        period: "July 2025 - August 2025",
        description: "Developed a MERN-based Point of Sale (POS) system featuring JWT authentication and modular REST APIs for inventory, sales, purchases, and account management following clean architecture principles.",
        skills: ["MERN Stack", "JWT", "Node.js", "Express", "Clean Architecture"]
    }
];

export default function Experience() {
    return (
        <section id="experience" className="relative z-20 bg-black py-24 px-4 md:px-12 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl md:text-6xl font-bold mb-16 text-center transform-gpu"
                >
                    Experience
                </motion.h2>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col md:flex-row gap-8 md:gap-16 border-l-2 border-white/10 pl-8 md:pl-12 relative transform-gpu"
                        >
                            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_12px_rgba(59,130,246,0.8)]" />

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
                                        <span key={skill} className="px-3 py-1 bg-white/5 text-sm text-gray-400 rounded-md border border-white/5 hover:border-blue-500/30 hover:text-blue-400 transition-colors duration-200">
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
