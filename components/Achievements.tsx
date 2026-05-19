import Image from "next/image";
import React from "react";

const Achievements = () => {
    return (
        <section id="achievements" className="relative z-20 py-20 bg-transparent text-white">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                <h2 className="text-4xl font-bold mb-12 text-center">
                    Achievements
                </h2>

                <div className="flex flex-col md:flex-row items-center gap-10 bg-gray-900/50 p-8 rounded-2xl border border-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300">
                    {/* Certificate Image */}
                    <div className="w-full md:w-1/2 relative group">
                        <div className="relative h-64 md:h-80 w-full overflow-hidden rounded-xl">
                            <Image
                                src="/hacktoberfest_certificate.jpg"
                                alt="Hacktoberfest Hackathon Certificate"
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="w-full md:w-1/2 space-y-4">
                        <h3 className="text-2xl font-semibold ">
                            Hacktoberfest 2.0 (AWS Cloud Club MUET)
                        </h3>
                        <p className="text-sm font-medium uppercase tracking-widest">
                            3rd Place Winner | GitHub October 2025
                        </p>
                        <p className="leading-relaxed">
                            Secured <span className="text-white font-bold">Top 3 position</span> by delivering three projects within 7 hours, demonstrating rapid full-stack execution. Built two MERN applications and Dockerized one project for scalable and portable deployment.
                        </p>
                        <div className="space-y-2 pt-2">
                            <p className="text-sm">Key Projects Developed:</p>
                            <ul className="list-disc list-inside ml-2 space-y-1">
                                <li>
                                    <span className=" font-medium">SmartCity</span> - Waste Collection and Tracking Portal
                                </li>
                                <li>
                                    <span className=" font-medium">ShopEase</span> - Inventory and Management System
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Achievements;
