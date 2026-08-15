"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaTrophy } from "react-icons/fa";

const certifications = [
    {
        title: "Mastering NestJS",
        issuer: "Packt",
        badge: "Backend & Architecture"
    },
    {
        title: "MongoDB Node.js Developer Path",
        issuer: "MongoDB",
        badge: "Database Engineering"
    },
    {
        title: "PostgreSQL for Everybody Specialization",
        issuer: "University of Michigan",
        badge: "Relational DB & SQL"
    }
];

const Achievements = () => {
    return (
        <section id="education-achievements" className="relative z-20 py-24 bg-black text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto px-4 md:px-12">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl md:text-6xl font-bold mb-16 text-center"
                >
                    Education & Certifications
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Education Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-[#1c1c1c] p-8 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl border border-blue-500/20">
                                    <FaGraduationCap className="w-6 h-6" />
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Education</span>
                                    <h3 className="text-xl font-bold text-white">Software Engineering</h3>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-lg font-medium text-gray-200">
                                    Mehran University of Engineering and Technology
                                </p>
                                <div className="flex items-center justify-between text-sm text-gray-400 pt-2 border-t border-white/5">
                                    <span>Bachelor of Engineering</span>
                                    <span className="text-blue-400 font-semibold">CGPA: 3.15</span>
                                </div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider">
                                    Expected Graduation: Dec 2026
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Certifications Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="bg-[#1c1c1c] p-8 rounded-3xl border border-white/10 hover:border-blue-500/30 transition-all flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
                                    <FaCertificate className="w-6 h-6" />
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">Verified Skills</span>
                                    <h3 className="text-xl font-bold text-white">Certifications</h3>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {certifications.map((cert, idx) => (
                                    <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors">
                                        <div className="flex items-center justify-between">
                                            <h4 className="text-sm font-semibold text-white">{cert.title}</h4>
                                            <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{cert.issuer}</span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-1">{cert.badge}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Hackathon Achievement Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-[#1c1c1c] p-8 rounded-3xl border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
                                    <FaTrophy className="w-6 h-6" />
                                </div>
                                <div>
                                    <span className="text-xs uppercase tracking-widest text-amber-400 font-bold">3rd Place Winner</span>
                                    <h3 className="text-xl font-bold text-white">Hacktoberfest 2.0</h3>
                                </div>
                            </div>

                            <p className="text-xs uppercase tracking-wider text-gray-400 mb-3">AWS Cloud Club MUET • Oct 2025</p>

                            <p className="text-sm text-gray-300 leading-relaxed mb-4">
                                Built three production-ready software applications within <span className="text-amber-400 font-semibold">7 hours</span>, including two MERN stack systems and one Dockerized deployment.
                            </p>

                            <div className="relative h-28 w-full overflow-hidden rounded-xl border border-white/10">
                                <Image
                                    src="/hacktoberfest_certificate.jpg"
                                    alt="Hacktoberfest Hackathon Certificate"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
