
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    ArrowDownRight,
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Check,
    ChevronLeft,
    ChevronRight,
    Fuel,
    Gauge,
    Heart,
    Menu,
    Settings2,
    X
} from "lucide-react";

import "./VehicleShowroom.css";


/* =========================================
   WILL AUTO'S LTD
   TEMPORARY SHOWROOM VEHICLES

   These are demonstration listings.
   Replace them with verified inventory
   before the website goes live.
========================================= */

const vehicles = [
    {
        id: "toyota-camry",
        brand: "TOYOTA",
        name: "Camry XSE",
        fullName: "Toyota Camry XSE",
        year: "2022",
        price: "₦38,500,000",
        priceValue: 38500000,
        condition: "Foreign Used",
        mileage: "28,000 km",
        engine: "2.5L 4-Cylinder",
        transmission: "Automatic",
        fuel: "Petrol",
        color: "Pearl White",
        description:
            "A refined everyday sedan with a confident road presence, comfortable cabin and a balanced combination of performance and practicality.",
        images: [
            "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?auto=format&fit=crop&w=1800&q=90"
        ],
        tag: "FEATURED"
    },
    {
        id: "mercedes-c-class",
        brand: "MERCEDES-BENZ",
        name: "C300 AMG Line",
        fullName: "Mercedes-Benz C300 AMG Line",
        year: "2021",
        price: "₦52,000,000",
        priceValue: 52000000,
        condition: "Foreign Used",
        mileage: "31,500 km",
        engine: "2.0L Turbo",
        transmission: "Automatic",
        fuel: "Petrol",
        color: "Obsidian Black",
        description:
            "A sophisticated executive sedan combining an elegant exterior, a premium interior and responsive turbocharged performance.",
        images: [
            "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1618843479618-39b7e6b8e3c2?auto=format&fit=crop&w=1800&q=90"
        ],
        tag: "PREMIUM"
    },
    {
        id: "lexus-rx350",
        brand: "LEXUS",
        name: "RX 350",
        fullName: "Lexus RX 350",
        year: "2020",
        price: "₦49,000,000",
        priceValue: 49000000,
        condition: "Foreign Used",
        mileage: "42,000 km",
        engine: "3.5L V6",
        transmission: "Automatic",
        fuel: "Petrol",
        color: "Graphite Grey",
        description:
            "A premium SUV designed around comfort, quietness and everyday versatility, with a spacious cabin and a commanding driving position.",
        images: [
            "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1800&q=90"
        ],
        tag: "SUV"
    },
    {
        id: "bmw-5-series",
        brand: "BMW",
        name: "530i M Sport",
        fullName: "BMW 530i M Sport",
        year: "2022",
        price: "₦57,000,000",
        priceValue: 57000000,
        condition: "Foreign Used",
        mileage: "25,000 km",
        engine: "2.0L Turbo",
        transmission: "Automatic",
        fuel: "Petrol",
        color: "Mineral White",
        description:
            "A modern executive saloon with a sporty character, carefully designed cabin and an engaging driving experience.",
        images: [
            "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=1800&q=90",
            "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1800&q=90"
        ],
        tag: "SPORT"
    }
];


const categories = [
    "All Vehicles",
    "Sedans",
    "SUVs",
    "Luxury"
];


function VehicleShowroom() {

    const [activeCategory, setActiveCategory] = useState("All Vehicles");
    const [flippedVehicle, setFlippedVehicle] = useState(null);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [activeImage, setActiveImage] = useState(0);
    const [savedVehicles, setSavedVehicles] = useState([]);

    const filteredVehicles = vehicles.filter((vehicle) => {

        if (activeCategory === "All Vehicles") {
            return true;
        }

        if (activeCategory === "Sedans") {
            return ["toyota-camry", "mercedes-c-class", "bmw-5-series"].includes(vehicle.id);
        }

        if (activeCategory === "SUVs") {
            return vehicle.id === "lexus-rx350";
        }

        if (activeCategory === "Luxury") {
            return ["mercedes-c-class", "lexus-rx350", "bmw-5-series"].includes(vehicle.id);
        }

        return true;
    });


    const openVehicle = (vehicle) => {
        setSelectedVehicle(vehicle);
        setActiveImage(0);
        setFlippedVehicle(null);
    };


    const closeVehicle = () => {
        setSelectedVehicle(null);
        setActiveImage(0);
    };


    const toggleSaved = (vehicleId) => {
        setSavedVehicles((current) => {

            if (current.includes(vehicleId)) {
                return current.filter((id) => id !== vehicleId);
            }

            return [...current, vehicleId];
        });
    };


    const showPreviousImage = () => {
        if (!selectedVehicle) return;

        setActiveImage((current) =>
            current === 0
                ? selectedVehicle.images.length - 1
                : current - 1
        );
    };


    const showNextImage = () => {
        if (!selectedVehicle) return;

        setActiveImage((current) =>
            current === selectedVehicle.images.length - 1
                ? 0
                : current + 1
        );
    };


    const handleCardClick = (vehicle) => {

        const isMobile = window.matchMedia("(hover: none)").matches;

        if (isMobile && flippedVehicle !== vehicle.id) {
            setFlippedVehicle(vehicle.id);
            return;
        }

        openVehicle(vehicle);
    };


    return (

        <section className="will-showroom" id="vehicles">

            {/* =================================
                SHOWROOM INTRODUCTION
            ================================= */}

            <div className="showroom-heading">

                <div className="showroom-heading-left">

                    <span className="showroom-eyebrow">
                        <span className="eyebrow-line"></span>
                        THE WILL COLLECTION
                    </span>

                    <h2>
                        Find your
                        <span> next drive.</span>
                    </h2>

                </div>


                <div className="showroom-heading-right">

                    <p>
                        Carefully selected vehicles.
                        Exceptional choices.
                        A better way to find your next car.
                    </p>

                    <a href="#contact" className="showroom-text-link">
                        Speak with our team
                        <ArrowUpRight size={17} />
                    </a>

                </div>

            </div>


            {/* =================================
                CATEGORY FILTERS
            ================================= */}

            <div className="showroom-toolbar">

                <div className="showroom-categories">

                    {categories.map((category) => (

                        <button
                            key={category}
                            type="button"
                            className={
                                activeCategory === category
                                    ? "category-button active"
                                    : "category-button"
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>


                <div className="showroom-count">
                    <span className="count-dot"></span>

                    {filteredVehicles.length} VEHICLES
                </div>

            </div>


            {/* =================================
                VEHICLE COLLECTION
            ================================= */}

            <div className="vehicle-grid">

                {filteredVehicles.map((vehicle, index) => {

                    const isFlipped = flippedVehicle === vehicle.id;
                    const isSaved = savedVehicles.includes(vehicle.id);

                    return (

                        <motion.article
                            key={vehicle.id}
                            layoutId={`vehicle-card-${vehicle.id}`}
                            className={`vehicle-card ${isFlipped ? "is-flipped" : ""}`}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.08
                            }}
                            onMouseEnter={() => {
                                if (window.matchMedia("(hover: hover)").matches) {
                                    setFlippedVehicle(vehicle.id);
                                }
                            }}
                            onMouseLeave={() => {
                                if (window.matchMedia("(hover: hover)").matches) {
                                    setFlippedVehicle(null);
                                }
                            }}
                            onClick={() => handleCardClick(vehicle)}
                        >

                            <div className="vehicle-card-inner">

                                {/* FRONT OF CARD */}

                                <div className="vehicle-card-face vehicle-card-front">

                                    <img
                                        src={vehicle.images[0]}
                                        alt={vehicle.fullName}
                                        className="vehicle-card-image"
                                    />

                                    <div className="vehicle-image-shade"></div>


                                    <div className="vehicle-card-top">

                                        <span className="vehicle-tag">
                                            {vehicle.tag}
                                        </span>

                                        <button
                                            type="button"
                                            className={`vehicle-save-button ${isSaved ? "saved" : ""}`}
                                            aria-label="Save vehicle"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                toggleSaved(vehicle.id);
                                            }}
                                        >
                                            <Heart
                                                size={18}
                                                fill={isSaved ? "currentColor" : "none"}
                                            />
                                        </button>

                                    </div>


                                    <div className="vehicle-front-bottom">

                                        <div>
                                            <span className="vehicle-brand">
                                                {vehicle.brand}
                                            </span>

                                            <h3>{vehicle.name}</h3>
                                        </div>

                                        <span className="vehicle-front-arrow">
                                            <ArrowUpRight size={21} />
                                        </span>

                                    </div>


                                    <span className="vehicle-front-hint">
                                        HOVER TO DISCOVER
                                    </span>

                                </div>


                                {/* BACK OF CARD */}

                                <div className="vehicle-card-face vehicle-card-back">

                                    <div className="vehicle-back-image-wrap">

                                        <img
                                            src={vehicle.images[1]}
                                            alt={`${vehicle.fullName} alternate view`}
                                            className="vehicle-back-image"
                                        />

                                        <div className="vehicle-back-image-shade"></div>

                                        <span className="vehicle-back-label">
                                            {vehicle.condition}
                                        </span>

                                    </div>


                                    <div className="vehicle-back-content">

                                        <div className="vehicle-back-title">

                                            <div>
                                                <span className="vehicle-brand">
                                                    {vehicle.brand}
                                                </span>

                                                <h3>{vehicle.name}</h3>
                                            </div>

                                            <span className="vehicle-year">
                                                {vehicle.year}
                                            </span>

                                        </div>


                                        <div className="vehicle-back-price">
                                            {vehicle.price}
                                        </div>


                                        <div className="vehicle-quick-specs">

                                            <span>
                                                <Gauge size={14} />
                                                {vehicle.mileage}
                                            </span>

                                            <span>
                                                <Settings2 size={14} />
                                                {vehicle.transmission}
                                            </span>

                                        </div>


                                        <button
                                            type="button"
                                            className="vehicle-view-button"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                openVehicle(vehicle);
                                            }}
                                        >
                                            View vehicle
                                            <ArrowUpRight size={18} />
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </motion.article>

                    );

                })}

            </div>


            {/* =================================
                COLLECTION FOOTER
            ================================= */}

            <div className="showroom-bottom">

                <span>
                    MORE THAN A CAR. A BETTER EXPERIENCE.
                </span>

                <a href="#contact">
                    Find your vehicle
                    <ArrowRight size={17} />
                </a>

            </div>


            {/* =================================
                EXPANDED VEHICLE PRESENTATION
            ================================= */}

            <AnimatePresence>

                {selectedVehicle && (

                    <motion.div
                        className="vehicle-expanded-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={closeVehicle}
                    >

                        <motion.div
                            layoutId={`vehicle-card-${selectedVehicle.id}`}
                            className="vehicle-expanded-panel"
                            onClick={(event) => event.stopPropagation()}
                            transition={{
                                type: "spring",
                                stiffness: 75,
                                damping: 19
                            }}
                        >

                            <button
                                type="button"
                                className="expanded-close-button"
                                onClick={closeVehicle}
                                aria-label="Close vehicle presentation"
                            >
                                <X size={22} />
                                <span>Close</span>
                            </button>


                            <div className="expanded-layout">

                                {/* IMAGE GALLERY */}

                                <div className="expanded-gallery">

                                    <div className="expanded-main-image">

                                        <AnimatePresence mode="wait">

                                            <motion.img
                                                key={selectedVehicle.images[activeImage]}
                                                src={selectedVehicle.images[activeImage]}
                                                alt={selectedVehicle.fullName}
                                                initial={{ opacity: 0, scale: 1.025 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.35 }}
                                            />

                                        </AnimatePresence>


                                        <button
                                            type="button"
                                            className="gallery-arrow gallery-arrow-left"
                                            onClick={showPreviousImage}
                                            aria-label="Previous photograph"
                                        >
                                            <ChevronLeft size={23} />
                                        </button>

                                        <button
                                            type="button"
                                            className="gallery-arrow gallery-arrow-right"
                                            onClick={showNextImage}
                                            aria-label="Next photograph"
                                        >
                                            <ChevronRight size={23} />
                                        </button>


                                        <div className="gallery-counter">
                                            {String(activeImage + 1).padStart(2, "0")}
                                            <span>/</span>
                                            {String(selectedVehicle.images.length).padStart(2, "0")}
                                        </div>

                                    </div>


                                    <div className="expanded-thumbnails">

                                        {selectedVehicle.images.map((image, index) => (

                                            <button
                                                type="button"
                                                key={image}
                                                className={
                                                    activeImage === index
                                                        ? "thumbnail-button active"
                                                        : "thumbnail-button"
                                                }
                                                onClick={() => setActiveImage(index)}
                                            >
                                                <img src={image} alt={`Vehicle view ${index + 1}`} />
                                            </button>

                                        ))}

                                    </div>

                                </div>


                                {/* VEHICLE INFORMATION */}

                                <div className="expanded-information">

                                    <div className="expanded-topline">

                                        <span className="showroom-eyebrow">
                                            <span className="eyebrow-line"></span>
                                            VEHICLE DETAILS
                                        </span>

                                        <span className="expanded-stock-label">
                                            <Check size={14} />
                                            Demonstration listing
                                        </span>

                                    </div>


                                    <span className="expanded-brand">
                                        {selectedVehicle.brand}
                                    </span>

                                    <h2>{selectedVehicle.name}</h2>

                                    <p className="expanded-full-name">
                                        {selectedVehicle.fullName}
                                    </p>


                                    <div className="expanded-price">
                                        {selectedVehicle.price}
                                    </div>


                                    <div className="expanded-condition">
                                        {selectedVehicle.condition}
                                        <span></span>
                                        {selectedVehicle.year}
                                    </div>


                                    <div className="expanded-divider"></div>


                                    <h3 className="expanded-section-title">
                                        Vehicle specifications
                                    </h3>


                                    <div className="expanded-spec-grid">

                                        <div className="expanded-spec">
                                            <Gauge size={18} />

                                            <div>
                                                <span>MILEAGE</span>
                                                <strong>{selectedVehicle.mileage}</strong>
                                            </div>
                                        </div>


                                        <div className="expanded-spec">
                                            <Settings2 size={18} />

                                            <div>
                                                <span>TRANSMISSION</span>
                                                <strong>{selectedVehicle.transmission}</strong>
                                            </div>
                                        </div>


                                        <div className="expanded-spec">
                                            <Fuel size={18} />

                                            <div>
                                                <span>FUEL TYPE</span>
                                                <strong>{selectedVehicle.fuel}</strong>
                                            </div>
                                        </div>


                                        <div className="expanded-spec">
                                            <ArrowDownRight size={18} />

                                            <div>
                                                <span>ENGINE</span>
                                                <strong>{selectedVehicle.engine}</strong>
                                            </div>
                                        </div>

                                    </div>


                                    <div className="expanded-divider"></div>


                                    <h3 className="expanded-section-title">
                                        About this vehicle
                                    </h3>

                                    <p className="expanded-description">
                                        {selectedVehicle.description}
                                    </p>


                                    <div className="expanded-extra-details">

                                        <span>
                                            <small>EXTERIOR COLOUR</small>
                                            <strong>{selectedVehicle.color}</strong>
                                        </span>

                                        <span>
                                            <small>MODEL YEAR</small>
                                            <strong>{selectedVehicle.year}</strong>
                                        </span>

                                    </div>


                                    <a
                                        href="#contact"
                                        className="expanded-enquiry-button"
                                        onClick={closeVehicle}
                                    >
                                        Enquire about this vehicle
                                        <ArrowUpRight size={19} />
                                    </a>


                                    <p className="expanded-demo-note">
                                        Demonstration vehicle information.
                                        Availability and specifications must be verified.
                                    </p>

                                </div>

                            </div>

                        </motion.div>

                    </motion.div>

                )}

            </AnimatePresence>

        </section>

    );

}


export default VehicleShowroom;
