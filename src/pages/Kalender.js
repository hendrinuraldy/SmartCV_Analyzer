import React from "react";
import { motion } from "framer-motion";
import { Upload, Cpu, Lightbulb, FileCheck } from "lucide-react";

const steps = [
    {
        icon: <Upload size={40} />,
        title: "Unggah CV Kamu",
        desc: "Mulailah dengan mengunggah CV dalam format PDF atau DOCX untuk dianalisis.",
    },
    {
        icon: <Cpu size={40} />,
        title: "Analisis AI",
        desc: "AI kami yang didukung OpenRouter memproses isi CV dan mengidentifikasi kekuatan serta kekurangannya.",
    },
    {
        icon: <Lightbulb size={40} />,
        title: "Dapatkan Rekomendasi",
        desc: "Terima rekomendasi posisi kerja dan saran peningkatan CV yang relevan dengan profilmu.",
    },
    {
        icon: <FileCheck size={40} />,
        title: "Tingkatkan CV Kamu",
        desc: "Perbarui CV-mu berdasarkan hasil analisis dan rekomendasi AI untuk peluang karier yang lebih baik.",
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-20 bg-slate-900 text-white">
            <div className="max-w-6xl mx-auto text-center px-6">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold mb-10"
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Cara Kerja <span className="text-blue-400">AI-CV Insight</span>
                </motion.h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="bg-slate-800 rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <motion.div
                                className="flex justify-center mb-4 text-blue-400"
                                whileHover={{ scale: 1.1, rotate: 10 }}
                                transition={{ type: "spring", stiffness: 200 }}
                            >
                                {step.icon}
                            </motion.div>
                            <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                            <p className="text-slate-300 text-sm">{step.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
