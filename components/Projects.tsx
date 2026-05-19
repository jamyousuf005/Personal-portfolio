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
        <section id="projects" className="relative z-20 bg-transparent py-32 px-4 md:px-12 text-white">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl font-bold mb-16 text-center"
                >
                    Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-[#1c1c1c] rounded-3xl overflow-hidden border border-white/10 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Image Section */}
                            <div className="relative h-48 w-full overflow-hidden bg-gray-800">
                                <Image
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1c] to-transparent opacity-80" />
                            </div>

                            {/* Content */}
                            <div className="p-6 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold group-hover:text-blue-400 transition-colors">{project.title}</h3>
                                </div>

                                <p className="text-gray-400 mb-6 line-clamp-3 flex-grow text-sm leading-relaxed">
                                    {project.description}
                                </p>

                                {/* Topics/Tech Stack */}
                                {(project.topics && project.topics.length > 0) ? (
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.topics.slice(0, 5).map(topic => (
                                            <span key={topic} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-transparent text-blue-400 rounded-md">
                                                {topic}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    project.language && (
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 bg-blue-500/10 text-blue-400 rounded-md">
                                                {project.language}
                                            </span>
                                        </div>
                                    )
                                )}

                                <div className="mt-auto flex gap-4 pt-4 border-t border-white/10">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-sm font-semibold hover:text-blue-400 transition-colors flex items-center gap-2"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36 1.5-8 1.5C8.44 2 5.72.5 3.08 6c-1.3 2.15-1.1 5.09.28 7.5-3 0-6 2-6 5.5v2.75l.13.25h1.22c.96.2 1.95.2 2.91 0-6 2-6 5.5v2"></path></svg>
                                        GitHub
                                    </a>

                                    {project.website && (
                                        <a
                                            href={project.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-semibold text-accent hover:text-white transition-colors flex items-center gap-2 ml-auto"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                            Live Demo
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
