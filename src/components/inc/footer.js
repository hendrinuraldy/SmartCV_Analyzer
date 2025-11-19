import { motion } from "framer-motion";
import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-10 px-6 mt-16"
        >
            <div className="max-w-6xl mx-auto text-center space-y-6">
                {/* Brand / Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl font-bold text-white tracking-wide"
                >
                    Dibuat oleh <span className="text-purple-400">Raldy</span>
                </motion.h2>

                {/* Social Icons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex justify-center gap-6 text-2xl"
                >
                    <a
                        href="https://www.instagram.com/raldyhen/?next=%2F"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-pink-500 transition duration-300"
                    >
                        <FaInstagram />
                    </a>
                    <a
                        href="https://linkedin.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-500 transition duration-300"
                    >
                        <FaLinkedin />
                    </a>
                    <a
                        href="https://github.com/hendrinuraldy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-400 transition duration-300"
                    >
                        <FaGithub />
                    </a>
                </motion.div>

                {/* Divider */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="w-24 h-1 bg-purple-500 mx-auto rounded-full"
                />

                {/* Copyright */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="text-sm text-gray-500"
                >
                    © {new Date().getFullYear()} All rights reserved. Crafted by{" "}
                    <span className="text-purple-400 font-semibold">Raldy</span>.
                </motion.p>
            </div>
        </motion.footer>
    );
}

export default Footer;
