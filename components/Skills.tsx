"use client";

import React from 'react'
import { RiFirebaseFill, RiJavascriptFill, RiReactjsFill, RiNodejsLine } from 'react-icons/ri'
import { TbBrandTailwind, TbBrandNextjs, TbBrandTypescript, TbBrandMongodb } from 'react-icons/tb'
import { motion } from 'framer-motion'
import { RxFramerLogo } from 'react-icons/rx'

const iconVariants = (duration: number) => ({
    initial: { y: -10 },
    animate: {
        y: [10, -10],
        transition: {
            duration: duration,
            ease: "linear" as const,
            repeat: Infinity,
            repeatType: "reverse" as const,
        }
    }
})

const skills = [
    { name: "React", Icon: RiReactjsFill, color: "text-cyan-400", duration: 2.5 },
    { name: "Next.js", Icon: TbBrandNextjs, color: "text-white", duration: 3 },
    { name: "JavaScript", Icon: RiJavascriptFill, color: "text-yellow-300", duration: 5 },
    { name: "TypeScript", Icon: TbBrandTypescript, color: "text-blue-500", duration: 2 },
    { name: "Node.js", Icon: RiNodejsLine, color: "text-green-500", duration: 3.5 },
    { name: "MongoDB", Icon: TbBrandMongodb, color: "text-green-500", duration: 5.5 },
    { name: "Framer Motion", Icon: RxFramerLogo, color: "text-white", duration: 6 },
    { name: "Tailwind CSS", Icon: TbBrandTailwind, color: "text-cyan-400", duration: 4 },
    { name: "Firebase", Icon: RiFirebaseFill, color: "text-yellow-400", duration: 4.5 },
];

const Skills = () => {
    return (
        <section id="skills" className="relative z-20 bg-transparent py-32 px-4 md:px-12 text-white">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    whileInView={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: -100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                    className='text-4xl md:text-6xl font-bold mb-16 text-center'>Technologies</motion.h2>

                <motion.div
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                    className='flex flex-wrap items-center justify-center gap-8'>

                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial="initial"
                            animate="animate"
                            variants={iconVariants(skill.duration)}
                            className='p-4 border-4 border-neutral-800 rounded-2xl flex flex-col items-center gap-2 min-w-[120px] bg-[#1c1c1c] hover:bg-neutral-800/50 transition-colors'
                        >
                            <skill.Icon className={`text-7xl ${skill.color}`} />
                            <span className="text-sm font-medium text-gray-300 mt-2">{skill.name}</span>
                        </motion.div>
                    ))}

                </motion.div>
            </div>
        </section>
    )
}

export default Skills
