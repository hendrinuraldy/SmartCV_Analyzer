import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className={`navbar ${isScrolled ? "scrolled" : ""}`}>
            <div className="container mx-auto flex items-center justify-between px-6 py-3">
                <div className="text-xl font-extrabold text-white logo">
                    SmartCV Analyzer
                </div>

                {/* Hamburger Button */}
                <button
                    className="hamburger-btn md:hidden text-white focus:outline-none z-50"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        {isMenuOpen ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>

                {/* Desktop Menu */}
                <ul className="hidden md:flex space-x-8">
                    <li><a href="#home" className="nav-link">Home</a></li>
                    <li><a href="#tentang" className="nav-link">About</a></li>
                    <li><a href="#how-it-works" className="nav-link">Cara Kerja</a></li>
                    <li><a href="#fitur" className="nav-link">Fitur Utama</a></li>
                    {/* <li><Link to="/login" className="nav-link">Login</Link></li> */}
                </ul>

                {/* Mobile Menu */}
                <ul className={`mobile-menu md:hidden ${isMenuOpen ? "active" : ""}`}>
                    <li><a href="#home" className="nav-link" onClick={closeMenu}>Home</a></li>
                    <li><a href="#tentang" className="nav-link" onClick={closeMenu}>About</a></li>
                    <li><a href="#how-it-works" className="nav-link" onClick={closeMenu}>Cara Kerja</a></li>
                    <li><a href="#fitur" className="nav-link" onClick={closeMenu}>Fitur Utama</a></li>
                    {/* <li><Link to="/login" className="nav-link" onClick={closeMenu}>Login</Link></li> */}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;