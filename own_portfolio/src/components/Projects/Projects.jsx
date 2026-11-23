import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiGithub, FiExternalLink, FiFolder, FiFileText } from 'react-icons/fi';
import { SiReact, SiNextdotjs, SiMongodb, SiExpress, SiNodedotjs, SiTailwindcss, SiFigma, SiHtml5, SiCss3, SiJavascript } from 'react-icons/si';
import { TbCodeCircle } from 'react-icons/tb';
import VanillaTilt from 'vanilla-tilt';

import './Projects.css';
import jioHotstarImg from '../../assets/jio-hotstar.png';
import ultimateEarsImg from '../../assets/ultimate-ears.png';
import kiranaSetuImg from '../../assets/kiranaSetu.png';
import salomonImg from '../../assets/salomon.png';
import lacosteImg from '../../assets/lacoste.png';
import stanleyImg from '../../assets/stanley.png';
import figmaCgImg from '../../assets/figma-design-cg-clone.jpg';
import figmaEpicImg from '../../assets/figma-design-epic-hospital.jpg';
import githubAnalyzerImg from '../../assets/github-analyzer.png';
import caiaImg from '../../assets/caia.png';
import studentXchangeImg from '../../assets/studentXchange.png';

gsap.registerPlugin(ScrollTrigger);

const allProjects = [
    // ─── FULL STACK APPLICATIONS ───
    {
        title: 'CAIA — AI System Design Platform',
        filterCategory: 'Full Stack Apps',
        category: 'Full Stack',
        badge: 'AI Architecture',
        tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'System Design'],
        description: 'An AI-driven interactive system design learning platform featuring role-based access, automated architectural evaluation, and comprehensive Postman documentation.',
        image: caiaImg,
        github: 'https://github.com/mann2007-ptl/caia_system_design_mann_patel',
        live: 'https://caia-system-design.vercel.app/',
        apiDocs: 'https://documenter.getpostman.com/view/50840766/2sBXwmQYQA'
    },
    {
        title: 'KiranaSetu — Smart Store Inventory & POS',
        filterCategory: 'Full Stack Apps',
        category: 'Full Stack',
        badge: 'SaaS Platform',
        tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS'],
        description: 'A full-stack SaaS platform empowering local retail kirana stores with real-time inventory tracking, POS billing, low-stock alerts, and demand forecasting.',
        image: kiranaSetuImg,
        github: 'https://github.com/mann2007-ptl/kiranaSetu',
        live: 'https://kirana-setu-project.vercel.app/'
    },
    {
        title: 'StudentXchange — Campus Marketplace',
        filterCategory: 'Full Stack Apps',
        category: 'Full Stack',
        badge: 'Next.js 15 App',
        tech: ['Next.js 15', 'React', 'MongoDB Atlas', 'Tailwind CSS', 'NextAuth'],
        description: 'A student-centric second-hand marketplace built with Next.js App Router and MongoDB Atlas. Enables university students to buy, sell, and exchange books, lab gear, and dorm essentials.',
        image: studentXchangeImg,
        github: 'https://github.com/mann2007-ptl/studentXchange_NEXTJS-project',
        live: 'https://student-xchange-nextjs-project.vercel.app/'
    },
    {
        title: 'GitHub Profile Analyzer & Metrics',
        filterCategory: 'Full Stack Apps',
        category: 'Full Stack',
        badge: 'Data Analytics',
        tech: ['React.js', 'GitHub API', 'Chart.js', 'Tailwind CSS'],
        description: 'A developer metrics dashboard that queries the GitHub REST API, visualizes commit velocity, repo impact metrics, and programming language distributions.',
        image: githubAnalyzerImg,
        github: 'https://github.com/mann2007-ptl/Github-profileAnalyzer',
        live: 'https://mannpatel-githubanalyser.netlify.app/'
    },

    // ─── BRAND CLONES ───
    {
        title: 'JioHotstar Streaming Platform Clone',
        filterCategory: 'Brand Clones',
        category: 'Brand Clones',
        badge: 'Pixel-Perfect UI',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
        description: 'A pixel-perfect, responsive replica of the JioHotstar video streaming interface with interactive carousels, category trays, and fluid media navigation.',
        image: jioHotstarImg,
        github: 'https://github.com/mann2007-ptl/diwali_assgn',
        live: 'https://mannpatel108585-jiohotstar-clone.netlify.app/'
    },
    {
        title: 'Ultimate Ears Immersive Audio Showcase',
        filterCategory: 'Brand Clones',
        category: 'Brand Clones',
        badge: 'Product Showcase',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Animations'],
        description: 'An immersive product showcase website for Ultimate Ears with high-contrast visuals, dynamic product highlights, and smooth scroll micro-interactions.',
        image: ultimateEarsImg,
        github: 'https://github.com/mann2007-ptl/ultimate-ears-diwali-assgn',
        live: 'https://mannpatel-ultimate-ears-clone.netlify.app/'
    },
    {
        title: 'Salomon Outdoor Footwear Store',
        filterCategory: 'Brand Clones',
        category: 'Brand Clones',
        badge: 'E-Commerce UX',
        tech: ['HTML5', 'CSS3', 'JavaScript', 'E-Commerce'],
        description: 'A sleek e-commerce concept inspired by Salomon outdoor footwear, featuring editorial typography, dynamic product grids, and refined interaction design.',
        image: salomonImg,
        github: 'https://github.com/mann2007-ptl/salomon-diwali-asgn',
        live: 'https://mannpatel-salomon-clone.netlify.app/'
    },
    {
        title: 'Lacoste Luxury Brand Showcase',
        filterCategory: 'Brand Clones',
        category: 'Brand Clones',
        badge: 'Luxury Showcase',
        tech: ['HTML5', 'CSS3', 'Grid Layouts'],
        description: 'A luxury brand landing page for Lacoste emphasizing minimalist aesthetics, high-fashion grid spacing, and interactive hero media lookbooks.',
        image: lacosteImg,
        github: 'https://github.com/mann2007-ptl/diwali_assgn1',
        live: 'https://mannpatel108585-lacoste-clone.netlify.app/'
    },
    {
        title: 'Stanley 1913 Drinkware Store',
        filterCategory: 'Brand Clones',
        category: 'Brand Clones',
        badge: 'Interactive UI',
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        description: 'A dynamic online store showcase for Stanley drinkware featuring rich product cards, color swatch pickers, and smooth hover micro-animations.',
        image: stanleyImg,
        github: 'https://github.com/mann2007-ptl/stanley-diwal-assgn-',
        live: 'https://mannpatel-stanley.netlify.app/'
    },

    // ─── FIGMA / UI DESIGN ───
    {
        title: 'CodingGita Platform Redesign UI',
        filterCategory: 'UI/UX Design',
        category: 'UI/UX Design',
        badge: 'Figma Prototype',
        tech: ['Figma', 'UI Design', 'Design Systems', 'Prototyping'],
        description: 'A high-fidelity Figma redesign for the CodingGita platform focusing on clean visual hierarchy, modern dark mode aesthetics, and seamless user journeys.',
        image: figmaCgImg,
        github: '#',
        live: 'https://www.figma.com/design/Pz7nQd2tYfJ1mX8k/CodingGita-Clone?node-id=0-1&t=abcdef'
    },
    {
        title: 'Epic Hospital Healthcare Dashboard',
        filterCategory: 'UI/UX Design',
        category: 'UI/UX Design',
        badge: 'HealthTech System',
        tech: ['Figma', 'UX Research', 'Design System', 'Telemetry'],
        description: 'A comprehensive healthcare management dashboard created in Figma, optimizing patient telemetry records, doctor schedules, and emergency bed allocation.',
        image: figmaEpicImg,
        github: '#',
        live: 'https://www.figma.com/design/Xy8mNk3pQw9vL4z2/Epic-Hospital-Dashboard?node-id=0-1&t=abcdef'
    }
];

const filterOptions = [
    { key: 'All', label: 'All Projects', count: allProjects.length },
    { key: 'Full Stack Apps', label: 'Full Stack Apps', count: allProjects.filter(p => p.filterCategory === 'Full Stack Apps').length },
    { key: 'Brand Clones', label: 'Brand Clones', count: allProjects.filter(p => p.filterCategory === 'Brand Clones').length },
    { key: 'UI/UX Design', label: 'UI/UX Design', count: allProjects.filter(p => p.filterCategory === 'UI/UX Design').length }
];

const Projects = () => {
    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredProjects = activeFilter === 'All'
        ? allProjects
        : allProjects.filter(p => p.filterCategory === activeFilter);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cards = gsap.utils.toArray('.project-deck-card');
            
            gsap.fromTo(cards,
                { y: 40, opacity: 0, scale: 0.98 },
                {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: 'top 85%'
                    },
                    onComplete: () => {
                        cards.forEach(card => {
                            VanillaTilt.init(card, {
                                max: 5,
                                speed: 450,
                                glare: true,
                                'max-glare': 0.12,
                                perspective: 1200
                            });
                        });
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [activeFilter]);

    return (
        <section id="projects" className="projects-section section" ref={sectionRef}>
            <div className="container">
                <div className="section-header center">
                    <span className="section-label">03. Showcase</span>
                    <h2 className="section-title">
                        Featured <span className="accent">Exhibition</span>
                    </h2>
                    <p className="section-description">
                        Production-grade full-stack web applications, pixel-perfect frontend experiences, and end-to-end design systems.
                    </p>
                </div>

                {/* Filter Navigation */}
                <div className="project-filters">
                    {filterOptions.map(({ key, label, count }) => (
                        <button
                            key={key}
                            className={`filter-btn ${activeFilter === key ? 'active' : ''}`}
                            onClick={() => setActiveFilter(key)}
                        >
                            <span>{label}</span>
                            <span className="filter-count">{count}</span>
                        </button>
                    ))}
                </div>

                {/* Projects Deck */}
                <div className="projects-deck-container" ref={gridRef}>
                    {filteredProjects.map((project, idx) => (
                        <div className="project-deck-card" key={project.title}>
                            <div className="project-deck-image-side">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="project-deck-img"
                                    loading="lazy"
                                />
                                <div className="project-deck-overlay"></div>
                                <span className="project-index-badge">
                                    {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                                </span>
                                {project.badge && (
                                    <div className="project-badge-pill">
                                        <span className="badge-glow-dot"></span>
                                        {project.badge}
                                    </div>
                                )}
                            </div>

                            <div className="project-deck-info-side">
                                <div className="project-meta-row">
                                    <span className="project-deck-category">
                                        <FiFolder className="category-icon" /> {project.category}
                                    </span>
                                    {project.live && project.live !== '#' && (
                                        <span className="live-status-pill">
                                            <span className="live-dot-pulse"></span> Live
                                        </span>
                                    )}
                                </div>

                                <h3 className="project-deck-title">{project.title}</h3>
                                <p className="project-deck-desc">{project.description}</p>
                                
                                <div className="project-deck-tech-tags">
                                    {project.tech.map(t => (
                                        <span key={t} className="tech-chip">{t}</span>
                                    ))}
                                </div>

                                <div className="project-deck-actions">
                                    {project.github && project.github !== '#' && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="deck-btn deck-btn-ghost"
                                        >
                                            <FiGithub /> Source Code
                                        </a>
                                    )}
                                    {project.apiDocs && (
                                        <a
                                            href={project.apiDocs}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="deck-btn deck-btn-ghost"
                                        >
                                            <FiFileText /> API Docs
                                        </a>
                                    )}
                                    {project.live && project.live !== '#' && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="deck-btn deck-btn-gold"
                                        >
                                            <FiExternalLink /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
