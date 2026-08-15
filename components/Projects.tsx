"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ProjectData } from "@/lib/github";

interface ProjectsProps {
    projects: ProjectData[];
}

export default function Projects({ projects }: ProjectsProps) {
    if (!projects || projects.length === 0) return null;

    return (
        <section id="projects" className="relative z-20 bg-black py-32 px-4 md:px-12 text-white">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="text-4xl md:text-6xl font-bold mb-16 text-center transform-gpu"
                >
                    Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            whileHover={{ y: -8, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
                            className="group relative bg-[#1c1c1c] rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500/30 shadow-lg hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.15)] transition-colors duration-300 flex flex-col h-full transform-gpu"
                        >
                            {/* Image Section */}
                            <div className="relative h-48 w-full overflow-hidden bg-gray-800">
                                <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out transform-gpu will-change-transform"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] to-transparent opacity-80" />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors duration-300">{project.title}</h3>
                                </div>

                                <p className="text-gray-400 mb-6 line-clamp-3 flex-grow text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Topics/Tech Stack */}
                                {(project.topics && project.topics.length > 0) ? (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.topics.map(topic => (
                                            <span key={topic} className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-md">
                                                {topic}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    project.language && (
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            <span className="text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-md">
                                                {project.language}
                                            </span>
                                        </div>
                                    )
                                )}

                                <div className="mt-auto flex items-center gap-6 pt-4 border-t border-white/10">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-semibold hover:text-blue-400 transition-colors flex items-center gap-2"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36 1.5-8 1.5C8.44 2 5.72.5 3.08 6c-1.3 2.15-1.1 5.09.28 7.5-3 0-6 2-6 5.5v2"></path></svg>
                                        GitHub
                                    </a>

                                    {project.website && (
                                        <a
                                            href={project.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-2"
                                            title={project.website}
                                        >
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                            </span>
                                            Live
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
