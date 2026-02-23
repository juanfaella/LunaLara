import React from 'react';
import { Instagram, Linkedin, Twitter } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <img src="/Logo Negativo.png" alt="Luna Lara" className="footer-logo" />
                        <p>Psicoterapia y literatura para el crecimiento personal.</p>
                    </div>

                    <div className="footer-links">
                        <h4>Navegación</h4>
                        <ul>
                            <li><a href="#inicio">Inicio</a></li>
                            <li><a href="#sobre-mi">Sobre Mí</a></li>
                            <li><a href="#libros">Libros</a></li>
                            <li><a href="#contacto">Contacto</a></li>
                        </ul>
                    </div>

                    <div className="footer-social">
                        <h4>Redes Sociales</h4>
                        <div className="social-icons">
                            <a href="#"><Instagram size={20} /></a>
                            <a href="#"><Linkedin size={20} /></a>
                            <a href="#"><Twitter size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Luna Lara. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
