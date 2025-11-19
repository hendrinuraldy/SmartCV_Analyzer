import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // animasi elegan
import Button from "../components/ui/button.js";
import "../components/inc/Home.css";
import jamet from "../components/images/Gambar Web.png";

const Home = () => {
    return (
        <section id="home" className="home bg-gradient-to-b from-gray-50 to-white min-h-screen flex items-center overflow-hidden">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-12">

                {/* Teks di kiri */}
                <motion.div
                    className="home-text md:w-1/2 mb-10 md:mb-0"
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
                        Selamat Datang di{" "}
                        <span className="text-blue-600 drop-shadow-md">SmartCV Analyzer</span>
                    </h1>

                    <p className="text-gray-600 text-lg leading-relaxed mb-8 text-justify">
                        SmartCV Analyzer adalah sistem analisis CV berbasis kecerdasan buatan yang dirancang untuk membantu pengguna meningkatkan kualitas dan daya saing Curriculum Vitae mereka. Dengan integrasi OpenRouter API, sistem ini dapat memberikan analisis mendalam dan rekomendasi karier yang relevan berdasarkan isi CV dan preferensi pengguna.
                    </p>

                    {/* Tombol navigasi ke halaman About */}
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Link to="/Slide">
                            <Button>Coba Sekarang disini gratis</Button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Gambar di kanan */}
                <motion.div
                    className="home-image md:w-1/2 flex justify-center"
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    <img
                        src={jamet}
                        alt="jamet"
                        className="rounded-2xl shadow-2xl w-3/4 md:w-full hover:scale-105 hover:rotate-1 transition-transform duration-500"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Home;
