import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "../components/inc/Navbar.js";
import Home from "../pages/Home.js";
import About from "../pages/About.js";
import Kalender from "../pages/Kalender.js";
import FeatureSection from "../pages/FiturUtama.js";
import Footer from "../components/inc/footer.js";
import Login from "../components/inc/login.js";
import Slide from "../pages/Slide.js";
import CheckCVPage from "../pages/CheckCVPage.js"; // File baru dengan AI
import CVAnalyzer from "../pages/CV.js"; // File yang sudah ada
import CoverLetter from "../pages/CoverLetter.js";
import Interview from "../pages/interview.js";

function Layout() {
    const location = useLocation();

    // Daftar halaman yang tidak menampilkan Navbar
    const hideNavbarPaths = ["/cv", "/check-cv", "/login"];

    const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

    return (
        <>
            {/* Navbar hanya muncul jika path bukan /cv, /check-cv atau /login */}
            {!shouldHideNavbar && <Navbar />}

            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Home />
                            <About />
                            <Kalender />
                            <FeatureSection />
                            <Footer />
                        </>
                    }
                />
                <Route path="/Slide" element={<Slide />} />
                <Route path="/login" element={<Login />} />

                {/* Route untuk CV Analyzer */}
                <Route path="/check-cv" element={<CheckCVPage />} />
                <Route path="/cv" element={<CVAnalyzer />} />
                <Route path="/cover-letter" element={<CoverLetter />} />
                <Route path="/interview" element={<Interview />} />
            </Routes>
        </>
    );
}

function App() {
    return (
        <Router>
            <Layout />
        </Router>
    );
}

export default App;