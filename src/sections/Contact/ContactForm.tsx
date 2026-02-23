import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Send } from 'lucide-react';
import { contactSchema } from './ContactSchema';
import type { ContactFormData } from './ContactSchema';

const ContactForm: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<ContactFormData>({
        resolver: yupResolver(contactSchema) as any,
    });

    const onSubmit: SubmitHandler<ContactFormData> = (data) => {
        const subject = `Pedido de libro: ${data.libro}`;
        const body = `Hola Luna,\n\nMi nombre es ${data.nombre}.\nQuisiera pedir el libro "${data.libro}".\n\nMi mensaje: ${data.mensaje}\n\nEspero tus instrucciones para el pago.\n\nSaludos,\n${data.nombre}`;
        window.location.href = `mailto:contacto@lunalara.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <div className="contact-form-wrapper silver-shadow">
            <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
                <div className="form-group">
                    <label>Nombre Completo</label>
                    <input {...register('nombre')} className={errors.nombre ? 'error' : ''} />
                    {errors.nombre && <span className="error-msg">{errors.nombre.message}</span>}
                </div>

                <div className="form-group">
                    <label>Email</label>
                    <input {...register('email')} className={errors.email ? 'error' : ''} />
                    {errors.email && <span className="error-msg">{errors.email.message}</span>}
                </div>

                <div className="form-group">
                    <label>Libro de interés</label>
                    <select {...register('libro')} className={errors.libro ? 'error' : ''}>
                        <option value="">Selecciona un libro</option>
                        <option value="Ecos del Alma">Ecos del Alma</option>
                        <option value="El Laberinto de Papel">El Laberinto de Papel</option>
                        <option value="Consulta Psicológica">Nueva Consulta</option>
                    </select>
                    {errors.libro && <span className="error-msg">{errors.libro.message}</span>}
                </div>

                <div className="form-group">
                    <label>Mensaje</label>
                    <textarea {...register('mensaje')} rows={4} className={errors.mensaje ? 'error' : ''}></textarea>
                    {errors.mensaje && <span className="error-msg">{errors.mensaje.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-block">
                    Enviar Pedido <Send size={18} style={{ marginLeft: '10px' }} />
                </button>
            </form>
        </div>
    );
};

export default ContactForm;
