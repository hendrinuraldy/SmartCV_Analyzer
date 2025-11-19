import React from "react";
import { motion } from "framer-motion";
import jamet from "../images/jamet.png";

const Login = () => {
    return (
        <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-blue-50 to-white px-6">

            {/* Gambar di kiri */}
            <motion.div
                className="hidden md:flex md:w-1/2 justify-center items-center"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <img
                    src={jamet}
                    alt="Login Illustration"
                    className="w-3/4 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500"
                />
            </motion.div>

            {/* Form login di kanan */}
            <motion.div
                className="bg-white rounded-2xl shadow-lg p-8 md:w-1/3 w-full"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
                <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
                    Selamat Datang 👋
                </h2>
                <p className="text-center text-gray-500 mb-8">
                    Silakan masuk untuk melanjutkan
                </p>

                <form>
                    <div className="mb-5">
                        <label className="block text-gray-700 font-medium mb-2">
                            Username
                        </label>
                        <input
                            type="text"
                            placeholder="Masukkan username..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-gray-700 font-medium mb-2">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Masukkan password..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
                        />
                    </div>

                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition duration-300"
                    >
                        Login
                    </motion.button>
                </form>

                <p className="text-center text-gray-500 text-sm mt-6">
                    Belum punya akun?{" "}
                    <a href="#" className="text-blue-600 font-medium hover:underline">
                        Daftar sekarang
                    </a>
                </p>
            </motion.div>
        </section>
    );
};

export default Login;
