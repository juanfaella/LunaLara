import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section id="inicio" className="hero">
            <div className="container hero-content">
                <motion.div
                    className="hero-text"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <img src="/Logo Grande.png" alt="Luna Lara" className="hero-logo" />
                    <h1>Páginas que sanan, historias que transforman</h1>
                    <p>
                        Explora el mundo a través de la psicología y la literatura. Descubre herramientas
                        para el alma y relatos que transforman.
                    </p>
                    <div className="hero-btns">
                        <a href="#libros" className="btn btn-primary">Ver mis libros</a>
                        <a href="#sobre-mi" className="btn btn-outline">Conóceme</a>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-image"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="image-wrapper">
                        <div className="placeholder-portrait">
                            {/* Once image generation works, replace this */}
                            <div className="abstract-shape"></div>
                            <img src="/luna_lara_portrait.png" alt="Luna Lara" onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }} />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
