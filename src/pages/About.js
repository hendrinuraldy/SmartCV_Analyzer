import React from "react";
import { motion } from "framer-motion";
import "../components/inc/Home.css";

const features = [
    { icon: "fas fa-robot", text: "Analisis AI" },
    { icon: "fas fa-chart-line", text: "Skor Kualitas" },
    { icon: "fas fa-lightbulb", text: "Saran Perbaikan" },
    { icon: "fas fa-file-alt", text: "Format ATS-Friendly" },
    { icon: "fas fa-clock", text: "Analisis Instan" },
    { icon: "fas fa-shield-alt", text: "Data Aman" },
    { icon: "fas fa-download", text: "Export Report" },
];

const About = () => {
    return (
        <section id="tentang" className="py-20 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
                {/* Judul Section */}
                <motion.div
                    className="text-center mb-10"
                    initial={{ opacity: 0, y: -40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
                        Tentang Kami
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto rounded"></div>
                </motion.div>

                {/* Deskripsi */}
                <motion.div
                    className="max-w-4xl mx-auto text-center"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="text-gray-700 leading-relaxed text-justify md:text-center text-lg mb-6">
                        Platform analisis CV berbasis kecerdasan buatan yang membantu Anda
                        mengoptimalkan curriculum vitae untuk meningkatkan peluang diterima kerja.
                        Kami menggunakan teknologi AI terkini untuk menganalisis struktur, konten,
                        dan kesesuaian CV Anda dengan standar industri.
                    </p>
                    <p className="text-gray-700 leading-relaxed text-justify md:text-center text-lg">
                        Dengan pengalaman dalam pengembangan aplikasi berbasis AI dan pemahaman
                        mendalam tentang kebutuhan rekrutmen modern, kami hadir untuk memberikan
                        solusi yang praktis dan efektif bagi pencari kerja dan profesional yang
                        ingin meningkatkan kualitas CV mereka.
                    </p>
                </motion.div>

                {/* Fitur Unggulan */}
                <motion.div
                    className="text-center mt-16"
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h4 className="text-2xl font-semibold text-blue-700 mb-8">
                        Fitur Unggulan
                    </h4>

                    <div className="flex flex-wrap justify-center gap-4">
                        {features.map((item, index) => (
                            <motion.span
                                key={index}
                                className="skill-badge bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium flex items-center gap-2 hover:bg-blue-600 hover:text-white transition"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1, duration: 0.4 }}
                                whileHover={{ scale: 1.1, y: -4 }}
                                viewport={{ once: true }}
                            >
                                <i className={item.icon}></i> {item.text}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
