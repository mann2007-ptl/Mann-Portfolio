import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCalendar, FiMaximize2, FiChevronLeft, FiChevronRight, FiAward } from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';
import VanillaTilt from 'vanilla-tilt';
import { isMobileDevice } from '../../hooks/useDeviceDetect';

import ScrollReveal from '../ScrollReveal/ScrollReveal';
import './Hackathon.css';
import charusatCertificate from '../../assets/charusat-hackathon/charusat-X-oceanlab.jpg';
import charusatPoster from '../../assets/charusat-hackathon/postor.jpeg';
import charusatDuo from '../../assets/charusat-hackathon/duo.webp';
import charusatDashboard from '../../assets/charusat-hackathon/dashboard.png';
import globetrotterImg from '../../assets/globetrotter.png';
import talesImg from '../../assets/tales.jpg';
import kisanDostImg from '../../assets/kisanDost.png';

gsap.registerPlugin(ScrollTrigger);
const isDesktop = !isMobileDevice();

const Hackathon = () => {
    const sectionRef = useRef(null);
    const [lightbox, setLightbox] = useState({
        isOpen: false,
        images: [],
        index: 0
    });

    const hackathons = useMemo(() => [
        {
            id: 1,
            eventTitle: "VentureHack — AI Agriculture Hackathon",
            category: "AI AgriTech & Smart Farming",
            year: "2026",
            awardBadge: "🌱 AI AgriTech Finalist",
            summary: "Engineered an AI-driven agricultural platform solving complex crop management and predictive yield challenges for Indian farmers.",
            projectName: "Kisan Dost",
            projectDescription: "An AI-powered agricultural intelligence platform featuring machine learning crop disease detection, soil moisture and weather advisory, and localized market pricing. Built with FastAPI for high-performance ML inference and Next.js with multi-lingual voice accessibility (English, Hindi, Gujarati, Marathi).",
            tags: ["Next.js", "Python FastAPI", "Machine Learning", "Tailwind CSS", "Vercel"],
            github: "https://github.com/patelmanan112/kisandost",
            live: "https://venturehack.vercel.app/",
            certificate: kisanDostImg,
            gallery: [kisanDostImg]
        },
        {
            id: 2,
            eventTitle: "HackSprint Hackathon — 3rd Place",
            category: "Game Dev & Distributed AI",
            year: "2026",
            awardBadge: "🏆 3rd Place Winner",
            summary: "Secured 3rd Place at HackSprint Hackathon for technical innovation, multiplayer real-time architecture, and dynamic LLM mystery generation.",
            projectName: "Tales Beyond the Tomb",
            projectDescription: "A real-time multiplayer horror-mystery game featuring Socket.IO-powered synchronized rooms, live voting mechanics, LiveKit spatial voice channels, and Ollama LLM dynamic murder mystery generation across concurrent game lobbies.",
            tags: ["React 19", "Socket.IO", "LiveKit", "Node.js", "Express.js", "MongoDB", "Ollama LLM"],
            github: "https://github.com/mann2007-ptl/syntaxsquad",
            live: "https://tales-beyond-the-tomb-syntax-squad.vercel.app/",
            certificate: talesImg,
            gallery: [talesImg]
        },
        {
            id: 3,
            eventTitle: "Odoo Hackathon 2026",
            category: "Full-Stack Travel Architecture",
            year: "2026",
            awardBadge: "⭐ 100% Problem Completion",
            summary: "Achieved 100% problem statement completion at the official Odoo Hackathon with GlobeTrotter.",
            projectName: "GlobeTrotter — Multi-City Travel Planner",
            projectDescription: "A full-stack itinerary planning platform delivering 100% of the Odoo Hackathon benchmark. Features automated day-wise scheduling, multi-currency conversion, expense tracking with automated budget alerts, live meteorological forecasts, and shareable public travel dossiers using MySQL and Sequelize ORM.",
            tags: ["React 19", "Sequelize ORM", "MySQL", "Node.js", "Express.js", "JWT", "Google OAuth 2.0"],
            github: "https://github.com/mann2007-ptl/GlobeTrotter-Syntax-Squad",
            live: "https://globe-trotter-syntax-squad-five.vercel.app/",
            certificate: globetrotterImg,
            gallery: [globetrotterImg]
        },
        {
            id: 4,
            eventTitle: "OceanLab X CHARUSAT Hacks",
            category: "DEPSTAR & OceanLab",
            year: "2026",
            awardBadge: "🚀 48h National Hackathon",
            summary: "A national-level 48-hour offline hackathon focused on building AI-first SaaS solutions under intense deadlines.",
            projectName: "Venture AI",
            projectDescription: "An AI-powered startup evaluation and market validation engine that analyzes business propositions against real-time market data, competitive landscapes, and financial viability indices.",
            tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
            github: "https://github.com/Dev1822/VentureAI",
            live: "https://venture-ai-devduo.vercel.app/",
            certificate: charusatCertificate,
            gallery: [
                charusatCertificate,
                charusatPoster,
                charusatDuo,
                charusatDashboard
            ]
        },
        {
            id: 5,
            eventTitle: "Electrosphere 2026",
            category: "Technical Symposium",
            year: "2026",
            awardBadge: "⚡ Tech Fest Finalist",
            summary: "High-stakes university tech symposium focusing on innovative engineering systems and creative conversational interfaces.",
            projectName: "Kalix AI",
            projectDescription: "An intelligent multi-modal conversational assistant featuring concurrent thread management, image generation, speech-to-text / text-to-speech interaction, and persistent local session caching.",
            tags: ["HTML5", "CSS3", "JavaScript", "Web Speech API", "AI Chat"],
            github: "https://github.com/Dev1822/Kalix",
            live: "https://kalix-syntax-squad.vercel.app/",
            certificate: "/kalixAI/swaminarayan-uni-certi.jpeg",
            gallery: [
                "/kalixAI/swaminarayan-uni-certi.jpeg",
                "/kalixAI/kalix1.jpeg",
                "/kalixAI/kalix2.jpeg",
                "/kalixAI/kalix4.jpeg",
                "/kalixAI/kalix5.jpeg"
            ]
        }
    ], []);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.hack-header-anim',
                { y: 30, opacity: 0 },
                {
                    y: 0, opacity: 1,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 85%'
                    }
                }
            );

            gsap.fromTo('.hackathon-card-row',
                { opacity: 0, scale: 0.97, y: 40 },
                {
                    opacity: 1, scale: 1, y: 0,
                    stagger: 0.2,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 80%'
                    }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const openModal = useCallback((imgList, startIdx = 0) => {
        setLightbox({
            isOpen: true,
            images: Array.isArray(imgList) ? imgList : [imgList],
            index: startIdx
        });
        document.body.style.overflow = 'hidden';
    }, []);

    const closeModal = useCallback(() => {
        setLightbox(prev => ({ ...prev, isOpen: false }));
        document.body.style.overflow = 'auto';
    }, []);

    const nextImage = useCallback(() => {
        setLightbox(prev => ({
            ...prev,
            index: (prev.index + 1) % prev.images.length
        }));
    }, []);

    const prevImage = useCallback(() => {
        setLightbox(prev => ({
            ...prev,
            index: prev.index === 0 ? prev.images.length - 1 : prev.index - 1
        }));
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!lightbox.isOpen) return;
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightbox.isOpen, nextImage, prevImage, closeModal]);

    return (
        <section id="hackathon" className="hackathon-section section" ref={sectionRef}>
            <div className="container">
                <div className="section-header center hack-header-anim">
                    <ScrollReveal type="heading" stagger={0.1}>
                        <span className="section-label h-label">Competitions & Hackathons</span>
                        <h2 className="section-title h-title">
                            Hackathon <span className="accent">Achievements</span>
                        </h2>
                        <p className="section-description">
                            Products conceptualized, architected, and shipped under 24–48 hour high-pressure competitive environments.
                        </p>
                    </ScrollReveal>
                </div>

                <div className="hackathon-rows-container">
                    {hackathons.map((hack, index) => (
                        <HackathonCard key={hack.id} data={hack} index={index} onOpen={openModal} />
                    ))}
                </div>
            </div>

            {/* LIGHTBOX */}
            <AnimatePresence>
                {lightbox.isOpen && (
                    <motion.div
                        className="lightbox-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                    >
                        {lightbox.images.length > 1 && (
                            <>
                                <button className="lb-nav-btn lb-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}>
                                    <FiChevronLeft />
                                </button>
                                <button className="lb-nav-btn lb-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}>
                                    <FiChevronRight />
                                </button>
                            </>
                        )}

                        <motion.div
                            className="lightbox-main-content"
                            initial={{ scale: 0.92, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.92, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="lb-close-btn" onClick={closeModal} aria-label="Close">
                                <FiX />
                            </button>
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={lightbox.index}
                                    src={lightbox.images[lightbox.index]}
                                    className="lightbox-actual-img"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                />
                            </AnimatePresence>
                            {lightbox.images.length > 1 && (
                                <div className="lightbox-image-counter">
                                    {lightbox.index + 1} / {lightbox.images.length}
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

const HackathonCard = ({ data, index, onOpen }) => {
    const cardRef = useRef(null);
    const [activeImgIndex, setActiveImgIndex] = useState(0);

    const images = useMemo(() => {
        if (Array.isArray(data.gallery) && data.gallery.length > 0) {
            return data.gallery;
        }
        return [data.certificate];
    }, [data.gallery, data.certificate]);

    useEffect(() => {
        if (images.length <= 1) return;
        const timer = setInterval(() => {
            setActiveImgIndex(prev => (prev + 1) % images.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [images.length]);

    useEffect(() => {
        if (!isDesktop || !cardRef.current) return;
        VanillaTilt.init(cardRef.current, {
            max: 4,
            speed: 400,
            glare: true,
            "max-glare": 0.1,
            perspective: 1200
        });
    }, []);

    return (
        <div className="hackathon-card-row" ref={cardRef}>
            {/* Media Showcase Column */}
            <div className="hack-media-col" onClick={() => onOpen(images, activeImgIndex)}>
                <div className="hack-media-wrapper">
                    <AnimatePresence mode="wait">
                        <motion.img
                            key={activeImgIndex}
                            src={images[activeImgIndex]}
                            alt={data.projectName}
                            className="hack-media-img"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        />
                    </AnimatePresence>
                    <div className="hack-media-overlay"></div>
                    
                    {/* Top Badges */}
                    <div className="hack-badge-top-row">
                        {data.awardBadge && (
                            <span className="hack-award-pill">
                                {data.awardBadge}
                            </span>
                        )}
                        <span className="hack-year-pill">
                            <FiCalendar /> {data.year}
                        </span>
                    </div>

                    <div className="hack-media-zoom">
                        <FiMaximize2 />
                        <span>View Gallery ({images.length})</span>
                    </div>

                    {images.length > 1 && (
                        <div className="hack-gallery-dots">
                            {images.map((_, i) => (
                                <button
                                    key={i}
                                    className={`hack-dot ${i === activeImgIndex ? 'active' : ''}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveImgIndex(i);
                                    }}
                                    aria-label={`Show image ${i + 1}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Content Column */}
            <div className="hack-info-col">
                <div className="hack-meta-header">
                    <span className="hack-category-tag">{data.category}</span>
                    <span className="hack-event-title">{data.eventTitle}</span>
                </div>

                <h3 className="hack-project-name">
                    {data.projectName} <HiOutlineSparkles className="sparkle-icon" />
                </h3>

                <p className="hack-summary-lead">{data.summary}</p>
                <p className="hack-project-desc">{data.projectDescription}</p>

                <div className="hack-tags-row">
                    {data.tags.map(tag => (
                        <span key={tag} className="hack-tag-chip">{tag}</span>
                    ))}
                </div>

                <div className="hack-actions-row">
                    {data.github && data.github !== '#' && (
                        <a
                            href={data.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hack-action-btn btn-ghost"
                        >
                            <FiGithub /> Source Code
                        </a>
                    )}
                    {data.live && data.live !== '#' && (
                        <a
                            href={data.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hack-action-btn btn-gold"
                        >
                            <FiExternalLink /> Live Demo
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={() => onOpen(images, 0)}
                        className="hack-action-btn btn-accent-outline"
                    >
                        <FiAward /> Evidence & Gallery
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hackathon;
