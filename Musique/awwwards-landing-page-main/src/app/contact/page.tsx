'use client';

import { useState, useEffect, useRef } from 'react';
import styles from './page.module.scss';
import { FaLinkedin, FaGithub, FaInstagram, FaDribbble } from 'react-icons/fa';
import Image from 'next/image';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import ContactMenuBurger from './ContactMenuBurger';

export default function ContactPage() {
    const [copied, setCopied] = useState(false);
    const [currentTime, setCurrentTime] = useState('');
    const canvasRef = useRef(null);
    const email = 'zakaria@ztalali.com';

    useEffect(() => {
        const updateTime = () => {
            setCurrentTime(new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Paris' }));
        };
        
        updateTime();
        const interval = setInterval(updateTime, 1000);
        
        return () => clearInterval(interval);
    }, []);

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    useEffect(() => {
        if (!canvasRef.current) return;

        // Three.js setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ 
            canvas: canvasRef.current,
            alpha: true,
            antialias: true 
        });

        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Create particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 2000;
        const posArray = new Float32Array(particlesCount * 3);

        for(let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 5;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.006,
            color: '#455CE9',
            transparent: true,
            opacity: 0.8
        });

        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particles);

        camera.position.z = 2;

        // Mouse movement
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        const onDocumentMouseMove = (event: MouseEvent) => {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
        };

        document.addEventListener("mousemove", onDocumentMouseMove);

        // Animation
        const animate = () => {
            requestAnimationFrame(animate);

            particles.rotation.x += 0.002;
            particles.rotation.y += 0.002;

            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;

            particles.rotation.x += 0.08 * (targetY - particles.rotation.x);
            particles.rotation.y += 0.08 * (targetX - particles.rotation.y);

            const time = Date.now() * 0.0002;
            particles.position.y = Math.sin(time) * 0.1;

            renderer.render(scene, camera);
        };

        animate();

        // Handle resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener("resize", handleResize);

        // Cleanup
        return () => {
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("mousemove", onDocumentMouseMove);
            renderer.dispose();
            particles.geometry.dispose();
            particles.material.dispose();
        };
    }, []);

    return (
        <div className={styles.contactPage}>
            <ContactMenuBurger />
            <canvas ref={canvasRef} className={styles.backgroundCanvas} />
            
            <div className={styles.container}>
                <div className={styles.heroSection}>
                    <h1>Créons Ensemble Quelque Chose d'Extraordinaire</h1>
                </div>

                <div className={styles.contentGrid}>
                    <div className={styles.socialLinks}>
                        <h3>Connectez-vous avec Moi</h3>
                        <div className={styles.linksGrid}>
                            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <div className={styles.iconContainer}>
                                    <FaLinkedin />
                                </div>
                                <div className={styles.linkContent}>
                                    <span>LinkedIn</span>
                                    <p>Connectez-vous professionnellement</p>
                                </div>
                                <div className={styles.arrow}>→</div>
                            </a>

                            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <div className={styles.iconContainer}>
                                    <FaGithub />
                                </div>
                                <div className={styles.linkContent}>
                                    <span>GitHub</span>
                                    <p>Découvrez mes projets</p>
                                </div>
                                <div className={styles.arrow}>→</div>
                            </a>

                            <a href="https://fiverr.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <div className={styles.iconContainer}>
                                    <Image src="/images/fiverr.png" alt="Fiverr" width={24} height={24} />
                                </div>
                                <div className={styles.linkContent}>
                                    <span>Fiverr</span>
                                    <p>Engagez-moi pour vos projets</p>
                                </div>
                                <div className={styles.arrow}>→</div>
                            </a>

                            <a href="https://upwork.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                                <div className={styles.iconContainer}>
                                    <Image src="/images/upwor.png" alt="Upwork" width={24} height={24} />
                                </div>
                                <div className={styles.linkContent}>
                                    <span>Upwork</span>
                                    <p>Trouvez-moi sur Upwork</p>
                                </div>
                                <div className={styles.arrow}>→</div>
                            </a>
                        </div>
                    </div>

                    <div className={styles.emailSection}>
                        <h3>Contactez-moi</h3>
                        <div className={styles.emailContent}>
                            <div className={styles.emailDisplay}>
                                <p className={styles.email}>{email}</p>
                                <p className={styles.emailDescription}>N'hésitez pas à me contacter pour tout projet ou collaboration</p>
                            </div>
                            <div className={styles.emailButtons}>
                                <a href={`mailto:${email}`} className={styles.emailButton}>
                                    <span>Envoyer un Email</span>
                                </a>
                                <button onClick={handleCopy} className={styles.copyButton}>
                                    <span>Copier l'Email</span>
                                    {copied && <div className={styles.copiedPopup}>Email copié !</div>}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.footer}>
                <div className={styles.version}>
                    <p>Version 2024 © Édition</p>
                    <p>{currentTime} GMT+2</p>
                </div>
                <div className={styles.socialFooter}>
                    <a href="https://www.awwwards.com" target="_blank" rel="noopener noreferrer">Awwwards</a>
                    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                    <a href="https://www.dribbble.com" target="_blank" rel="noopener noreferrer">Dribbble</a>
                    <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
            </div>
        </div>
    );
} 