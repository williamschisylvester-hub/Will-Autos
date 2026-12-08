import { useEffect, useState } from "react";
import VehicleShowroom from "./components/VehicleShowroom";
import { AnimatePresence, motion } from "motion/react";
import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Menu,
    X
} from "lucide-react";

import "./App.css";


const vehicles = [
    {
        id: 1,
        name: "AUTOMOTIVE",
        highlight: "EXCELLENCE",
        subtitle: "THE ART OF AUTOMOTIVE EXCELLENCE",
        description:
            "Discover exceptional automobiles where sophistication, performance and timeless design come together.",
        image:
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=90",
        engine: "3.0-Litre",
        engineType: "Turbocharged Engine",
        power: "379 Horsepower",
        speed: "293 km/h",
        acceleration: "4.0 Seconds",
        caption: "A NEW STANDARD OF AUTOMOTIVE EXCELLENCE."
    }
];

function App() {

    const [loading, setLoading] = useState(true);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeVehicle, setActiveVehicle] = useState(0);

    const vehicle = vehicles[activeVehicle];

    useEffect(() => {

        const timer = setTimeout(() => {
            setLoading(false);
        }, 2500);

        return () => clearTimeout(timer);

    }, []);

    const nextVehicle = () => {
        setActiveVehicle((current) =>
            (current + 1) % vehicles.length
        );
    };

    const previousVehicle = () => {
        setActiveVehicle((current) =>
            (current - 1 + vehicles.length) % vehicles.length
        );
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (

        <div className="website">

            {/* ======================================
                CINEMATIC LOADING SCREEN
            ====================================== */}

            <AnimatePresence>

                {loading && (

                    <motion.div
                        className="loading-screen"
                        initial={{ opacity: 1 }}
                        exit={{
                            opacity: 0,
                            scale: 1.04
                        }}
                        transition={{ duration: 0.9 }}
                    >

                        <div className="loader-content">

                            <motion.div
                                className="loader-logo"
                                initial={{
                                    opacity: 0,
                                    y: 25
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: 1
                                }}
                            >
                                <span>WILL</span>

                                <span className="gold-text">
                                    AUTO'S LTD
                                </span>
                            </motion.div>

                            <motion.p
                                className="loader-subtitle"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                THE ART OF AUTOMOTIVE EXCELLENCE
                            </motion.p>

                            <div className="loader-track">
                                <div className="loader-progress"></div>
                            </div>

                            <p className="loader-status">
                                PREPARING YOUR EXPERIENCE
                            </p>

                        </div>

                        <div className="loader-bottom">
                            <span>WILL AUTO'S LTD</span>
                            <span>EST. AUTOMOTIVE EXPERIENCE</span>
                        </div>

                    </motion.div>

                )}

            </AnimatePresence>


            {/* ======================================
                MAIN WEBSITE
            ====================================== */}

            <motion.main
                className="main-home"
                initial={{ opacity: 0 }}
                animate={{
                    opacity: loading ? 0 : 1
                }}
                transition={{ duration: 1 }}
            >

                {/* ==================================
                    NAVIGATION
                ================================== */}

                <header className="main-header">

                    <a href="#" className="brand-logo">

                        <span className="brand-symbol">
                            W
                        </span>

                        <span className="brand-name">
                            WILL AUTO'S LTD
                        </span>

                    </a>


                    <nav className="desktop-nav">

                        <a href="#" className="active-link">
                            Home
                        </a>

                        <a href="#collection">
                            Collection
                        </a>

                        <a href="#about">
                            About
                        </a>

                        <a href="#contact">
                            Contact
                        </a>

                    </nav>


                    <a
                        href="#contact"
                        className="header-button"
                    >
                        ENQUIRE NOW
                        <ArrowUpRight size={15} />
                    </a>


                    <button
                        className="mobile-menu-button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        {menuOpen
                            ? <X size={24} />
                            : <Menu size={24} />
                        }
                    </button>

                </header>


                {/* MOBILE NAVIGATION */}

                <AnimatePresence>

                    {menuOpen && (

                        <motion.nav
                            className="mobile-nav"
                            initial={{
                                opacity: 0,
                                height: 0
                            }}
                            animate={{
                                opacity: 1,
                                height: "auto"
                            }}
                            exit={{
                                opacity: 0,
                                height: 0
                            }}
                        >

                            <a href="#" onClick={closeMenu}>
                                Home
                            </a>

                            <a href="#collection" onClick={closeMenu}>
                                Collection
                            </a>

                            <a href="#about" onClick={closeMenu}>
                                About
                            </a>

                            <a href="#contact" onClick={closeMenu}>
                                Contact
                            </a>

                        </motion.nav>

                    )}

                </AnimatePresence>


                {/* ==================================
                    CINEMATIC HERO
                ================================== */}

                <section className="hero-section">

                    <AnimatePresence mode="wait">

                        <motion.div
                            key={vehicle.id}
                            className="hero-image"
                            style={{
                                backgroundImage: `url("${vehicle.image}")`
                            }}
                            initial={{
                                opacity: 0,
                                scale: 1.08
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1
                            }}
                            exit={{
                                opacity: 0,
                                scale: 1.04
                            }}
                            transition={{
                                duration: 1.1
                            }}
                        />

                    </AnimatePresence>


                    <div className="hero-shade"></div>

                    <div className="hero-vignette"></div>


                    <div className="hero-content">

                        {/* LARGE BACKGROUND TITLE */}

                        <motion.div
                            className="hero-title"
                            initial={{
                                opacity: 0,
                                y: 45
                            }}
                            animate={{
                                opacity: loading ? 0 : 1,
                                y: loading ? 45 : 0
                            }}
                            transition={{
                                duration: 1.3,
                                delay: 0.2
                            }}
                        >

                            <span>
                                {vehicle.name}
                            </span>

                            <span className="title-second">
                                {vehicle.highlight}
                            </span>

                        </motion.div>


                        {/* VEHICLE INFORMATION */}

                        <div className="vehicle-information">

                            <motion.div
                                className="vehicle-specs specs-left"
                                initial={{
                                    opacity: 0,
                                    x: -35
                                }}
                                animate={{
                                    opacity: loading ? 0 : 1,
                                    x: loading ? -35 : 0
                                }}
                                transition={{
                                    duration: 1,
                                    delay: 0.6
                                }}
                            >

                                <div className="spec-item">

                                    <span className="spec-label">
                                        ENGINE
                                    </span>

                                    <span className="spec-line"></span>

                                    <strong>
                                        {vehicle.engine}
                                    </strong>

                                    <small>
                                        {vehicle.engineType}
                                    </small>

                                </div>


                                <div className="spec-item">

                                    <span className="spec-label">
                                        POWER
                                    </span>

                                    <span className="spec-line"></span>

                                    <strong>
                                        {vehicle.power}
                                    </strong>

                                </div>

                            </motion.div>


                            <div className="vehicle-spacer"></div>


                            <motion.div
                                className="vehicle-specs specs-right"
                                initial={{
                                    opacity: 0,
                                    x: 35
                                }}
                                animate={{
                                    opacity: loading ? 0 : 1,
                                    x: loading ? 35 : 0
                                }}
                                transition={{
                                    duration: 1,
                                    delay: 0.6
                                }}
                            >

                                <div className="spec-item">

                                    <span className="spec-label">
                                        TOP SPEED
                                    </span>

                                    <span className="spec-line"></span>

                                    <strong>
                                        {vehicle.speed}
                                    </strong>

                                </div>


                                <div className="spec-item">

                                    <span className="spec-label">
                                        0–100 KM/H
                                    </span>

                                    <span className="spec-line"></span>

                                    <strong>
                                        {vehicle.acceleration}
                                    </strong>

                                </div>

                            </motion.div>

                        </div>


                        {/* BOTTOM HERO CONTENT */}

                        <motion.div
                            className="hero-bottom"
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: loading ? 0 : 1
                            }}
                            transition={{
                                delay: 1
                            }}
                        >

                            <div className="hero-caption">

                                <span className="caption-line"></span>

                                <p>
                                    {vehicle.caption}
                                </p>

                            </div>


                            <div className="hero-controls">

                                <button
                                    onClick={previousVehicle}
                                    aria-label="Previous vehicle"
                                    disabled={vehicles.length <= 1}
                                >
                                    <ArrowLeft size={18} />
                                </button>

                                <span>
                                    01 / {String(vehicles.length).padStart(2, "0")}
                                </span>

                                <button
                                    onClick={nextVehicle}
                                    aria-label="Next vehicle"
                                    disabled={vehicles.length <= 1}
                                >
                                    <ArrowRight size={18} />
                                </button>

                            </div>


                            <a
                                href="#collection"
                                className="scroll-link"
                            >
                                EXPLORE
                                <ArrowDown size={15} />
                            </a>

                        </motion.div>

                    </div>

                </section>


                {/* ==================================
                    COLLECTION INTRODUCTION
                ================================== */}

                <VehicleShowroom />

                    <div className="collection-heading">

                        <div>

                            <span className="section-label">
                                THE WILL AUTO'S COLLECTION
                            </span>

                            <h2>
                                DISCOVER YOUR
                                <span> NEXT DRIVE.</span>
                            </h2>

                        </div>

                        <a
                            href="#contact"
                            className="collection-link"
                        >
                            FIND YOUR NEXT CAR
                            <ArrowUpRight size={17} />
                        </a>

                    </div>


                    <div className="collection-intro">

                        <p>
                            From refined everyday automobiles to
                            extraordinary luxury machines, discover
                            vehicles selected for their quality,
                            character and performance.
                        </p>

                    </div>

              


                {/* ==================================
                    ABOUT SECTION
                ================================== */}

                <section
                    className="about-section"
                    id="about"
                >

                    <div className="about-content">

                        <span className="section-label">
                            OUR PHILOSOPHY
                        </span>

                        <h2>
                            NOT JUST A
                            <span> CAR.</span>
                            <br />
                            AN EXPERIENCE.
                        </h2>

                        <p>
                            At WILL AUTO'S LTD, we believe choosing
                            an automobile should be an experience
                            defined by confidence, quality and
                            exceptional attention to detail.
                        </p>

                        <a
                            href="#contact"
                            className="text-link"
                        >
                            GET IN TOUCH
                            <ArrowUpRight size={17} />
                        </a>

                    </div>

                </section>


                {/* ==================================
                    CONTACT SECTION
                ================================== */}

                <section
                    className="contact-section"
                    id="contact"
                >

                    <span className="section-label">
                        YOUR NEXT JOURNEY STARTS HERE
                    </span>

                    <h2>
                        LET'S TALK
                        <span> CARS.</span>
                    </h2>

                    <p>
                        Have a question or looking for your next
                        automobile? We'd love to hear from you.
                    </p>

                    <a href="mailto:">
                        CONTACT WILL AUTO'S
                        <ArrowUpRight size={18} />
                    </a>

                </section>


                {/* ==================================
                    FOOTER
                ================================== */}

                <footer className="main-footer">

                    <a href="#" className="footer-brand">
                        WILL AUTO'S LTD
                    </a>

                    <p>
                        © {new Date().getFullYear()} WILL AUTO'S LTD.
                        ALL RIGHTS RESERVED.
                    </p>

                    <span>
                        DRIVE BEYOND EXPECTATIONS.
                    </span>

                </footer>

            </motion.main>

        </div>

    );

}

export default App;
