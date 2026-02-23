import React from 'react';
import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import './Books.css';

interface Book {
    id: number;
    title: string;
    description: string;
    price: string;
    image: string;
}

const books: Book[] = [
    {
        id: 1,
        title: 'Ecos del Alma',
        description: 'Una exploración profunda de nuestras heridas más íntimas y el camino hacia la sanación consciente.',
        price: '$25.00',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 2,
        title: 'El Laberinto de Papel',
        description: 'Historias entrelazadas que desafían nuestra percepción de la realidad y el poder de nuestras decisiones.',
        price: '$20.00',
        image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 3,
        title: 'Sanar el Presente',
        description: 'Guía práctica para encontrar el equilibrio emocional en la vida cotidiana a través de la psicología.',
        price: '$22.00',
        image: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&q=80&w=800',
    },
];

const Books: React.FC = () => {
    return (
        <section id="libros" className="books">
            <div className="container">
                <div className="section-header text-center">
                    <span className="subtitle">Librería</span>
                    <h2>Mis Obras</h2>
                    <p>Libros diseñados para acompañarte en tu proceso de autodescubrimiento.</p>
                </div>

                <div className="books-grid">
                    {books.map((book) => (
                        <motion.div
                            key={book.id}
                            className="book-card"
                            whileHover={{ y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="book-image">
                                <img src={book.image} alt={book.title} onError={(e) => {
                                    e.currentTarget.src = 'https://via.placeholder.com/300x450?text=' + book.title;
                                }} />
                            </div>
                            <div className="book-info">
                                <h3>{book.title}</h3>
                                <p>{book.description}</p>
                                <div className="book-footer">
                                    <span className="price">{book.price}</span>
                                    <a href={`#contacto`} className="btn btn-primary btn-sm">
                                        Pedir ahora <Mail size={16} style={{ marginLeft: '8px' }} />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Books;
