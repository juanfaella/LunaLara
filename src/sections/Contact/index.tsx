import React from 'react';
import { MapPin, Mail } from 'lucide-react';
import ContactForm from './ContactForm';
import './Contact.css';

const Contact: React.FC = () => {
    return (
        <section id="contacto" className="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <span className="subtitle">Contacto</span>
                        <h2>Inicia tu viaje hoy</h2>
                        <p>Si deseas adquirir uno de mis libros o tienes alguna consulta sobre mi práctica como psicóloga, no dudes en escribirme.</p>

                        <div className="info-items">
                            <div className="info-item">
                                <Mail className="icon" />
                                <div>
                                    <h4>Email</h4>
                                    <p>contacto@lunalara.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <MapPin className="icon" />
                                <div>
                                    <h4>Ubicación</h4>
                                    <p>Buenos Aires, Argentina (Presencial & Online)</p>
                                </div>
                            </div>
                        </div>

                        <div className="payment-note glass">
                            <h4>¿Cómo comprar?</h4>
                            <ol>
                                <li>Completa el formulario indicando el libro.</li>
                                <li>Recibirás un correo con los datos de pago.</li>
                                <li>Envía el comprobante por ese mismo medio.</li>
                                <li>¡Recibe tu libro y comienza a leer!</li>
                            </ol>
                        </div>
                    </div>
                    <ContactForm />
                </div>
            </div>
        </section>
    );
};

export default Contact;
