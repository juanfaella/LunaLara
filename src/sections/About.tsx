import React from 'react';
import './About.css';

const About: React.FC = () => {
    return (
        <section id="sobre-mi" className="about">
            <div className="container about-grid">
                <div className="about-image">
                    <div className="experience-badge glass">
                        <span>+15 Años</span>
                        <p>de experiencia</p>
                    </div>
                    <div className="image-decoration"></div>
                </div>

                <div className="about-text">
                    <span className="subtitle">Sobre Mí</span>
                    <h2>Acompañando procesos, escribiendo realidades</h2>
                    <p>
                        Soy Luna Lara, psicóloga clínica con una profunda pasión por la narrativa humana.
                        Creo que cada persona es un libro en construcción, y mi labor es ayudar a editar
                        aquellos capítulos que causan dolor para escribir nuevos finales.
                    </p>
                    <p>
                        Mi trabajo combina la rigurosidad de la psicología científica con la sensibilidad
                        de la literatura, ofreciendo un espacio de sanación integral y creativo.
                    </p>

                    <div className="stats">
                        <div className="stat-item">
                            <h4>Psicología</h4>
                            <p>Clínica y Cognitiva</p>
                        </div>
                        <div className="stat-item">
                            <h4>Literatura</h4>
                            <p>Ficción y Autoayuda</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
