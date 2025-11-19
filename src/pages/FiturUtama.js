import React from "react";
import { motion } from "framer-motion";
import { Brain, FileText, BarChart, Lightbulb, Download, RefreshCcw } from "lucide-react";

const features = [
    {
        icon: <FileText className="w-10 h-10 text-purple-600" />,
        title: "Analisa CV Otomatis",
        desc: "Unggah CV dalam format PDF atau Word, dan sistem akan membaca serta mengekstrak informasi secara otomatis tanpa kehilangan detail penting.",
    },
    {
        icon: <Brain className="w-10 h-10 text-blue-600" />,
        title: "Analisis Kecocokan Berbasis AI",
        desc: "Ditenagai AI HR Expert, sistem menilai kecocokan antara CV dan deskripsi pekerjaan secara objektif lengkap dengan skor dan status kecocokan.",
    },
    {
        icon: <BarChart className="w-10 h-10 text-indigo-600" />,
        title: "Visualisasi Skor & Breakdown",
        desc: "Tampilkan hasil analisis secara visual dengan grafik interaktif seperti progress bar dan circular score agar mudah dipahami pengguna.",
    },
    {
        icon: <Lightbulb className="w-10 h-10 text-yellow-500" />,
        title: "Rekomendasi & Tips Personal",
        desc: "Dapatkan rekomendasi aksi, strategi interview, serta tips pengembangan diri berdasarkan hasil analisis AI yang disesuaikan dengan profilmu.",
    },
    {
        icon: <Download className="w-10 h-10 text-green-600" />,
        title: "Unduh Hasil Analisis",
        desc: "Hasil analisis dapat diunduh dalam format laporan (.txt) untuk disimpan atau dibagikan kepada HR maupun mentor karier.",
    },
    {
        icon: <RefreshCcw className="w-10 h-10 text-pink-600" />,
        title: "Analisis Ulang & Reset Data",
        desc: "Mulai analisis baru kapan saja dengan fitur reset data yang aman dan disertai konfirmasi agar tidak kehilangan hasil sebelumnya.",
    },
];

const FeatureSection = () => {
    return (
        <section id="fitur" className="py-20 bg-gradient-to-br from-purple-50 via-white to-blue-50">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <motion.h2
                    className="text-4xl font-extrabold text-gray-900 mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Fitur Utama
                </motion.h2>
                <motion.p
                    className="text-gray-600 mb-12 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    CV Job Matcher membantu kamu memahami potensi dan kecocokan kariermu melalui analisis cerdas yang mudah digunakan.
                </motion.p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            className="bg-white shadow-lg rounded-2xl p-8 hover:shadow-xl transition-transform hover:-translate-y-2"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="flex justify-center mb-4">{f.icon}</div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">{f.title}</h3>
                            <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeatureSection;
