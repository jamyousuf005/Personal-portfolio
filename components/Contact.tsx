"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: "", email: "", message: "" });
                setTimeout(() => setStatus('idle'), 3000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 3000);
            }
        } catch (error) {
            console.error('Submission error:', error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="py-24 px-4 md:px-12 bg-transparent flex justify-center items-center min-h-screen relative z-20">
            <div className="max-w-7xl w-full mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24"
                >
                    {/* Left Column: Contact Info */}
                    <div className="space-y-12">
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-5xl font-bold text-white relative inline-block">
                                Get <span className="underline decoration-4 decoration-white/20 underline-offset-8">In Touch</span>
                            </h2>
                            <p className="text-gray-400 text-lg max-w-md">
                                I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                            </p>
                        </div>

                        <div className="space-y-8">
                            <h3 className="text-2xl font-semibold text-white">Contact Information</h3>

                            <div className="space-y-6">
                                {/* Email */}
                                <div className="flex items-start gap-4 group">
                                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                        <FaEnvelope className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium mb-1">Email</p>
                                        <a href="mailto:collabwithsunjay@gmail.com" className="text-lg text-white hover:text-blue-400 transition-colors font-medium break-all">
                                            jamyousif18@gmail.com
                                        </a>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start gap-4 group">
                                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                        <FaPhoneAlt className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium mb-1">Phone</p>
                                        <a href="tel:+923099030247" className="text-lg text-white hover:text-blue-400 transition-colors font-medium">
                                            03318955679
                                        </a>
                                    </div>
                                </div>

                                {/* Location */}
                                <div className="flex items-start gap-4 group">
                                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                                        <FaMapMarkerAlt className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 font-medium mb-1">Location</p>
                                        <p className="text-lg text-white font-medium">
                                            Hyderabad Sindh, Pakistan
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-semibold text-white">Connect With Me</h3>
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/jamyousuf005"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform duration-300"
                                >
                                    <FaGithub className="w-6 h-6" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/jamyousuf/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-4 bg-white text-black rounded-full hover:scale-110 transition-transform duration-300"
                                >
                                    <FaLinkedin className="w-6 h-6" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="bg-[#1c1c1c] p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
                        {/* Decorative Gradient Blob */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

                        <h3 className="text-2xl font-bold text-white mb-8 relative z-10">Send Me a Message</h3>

                        <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    required
                                    className="w-full px-4 py-4 bg-white rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="example@gmail.com"
                                    required
                                    className="w-full px-4 py-4 bg-white rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-1">Your Message</label>
                                <textarea
                                    id="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={5}
                                    placeholder="Hello Yousuf, I'd like to discuss a project..."
                                    required
                                    className="w-full px-4 py-4 bg-white rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className={`w-full py-4 font-bold rounded-xl transition-all flex items-center justify-center gap-2 group ${status === 'success' ? 'bg-green-500 text-white hover:bg-green-600' :
                                    status === 'error' ? 'bg-red-500 text-white hover:bg-red-600' :
                                        'bg-white text-black hover:bg-gray-200'
                                    }`}
                            >
                                {status === 'sending' ? (
                                    <span>Sending...</span>
                                ) : status === 'success' ? (
                                    <span>Message Sent!</span>
                                ) : status === 'error' ? (
                                    <span>Failed to Send</span>
                                ) : (
                                    <>
                                        <FaPaperPlane className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        <span>Send Message</span>
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
