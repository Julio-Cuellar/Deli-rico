import { useState } from 'react';
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    eventType: 'cumpleaños',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = `
Hola! Me gustaría cotizar un pastel:

Nombre: ${formData.name}
Email: ${formData.email}
Teléfono: ${formData.phone}
Tipo de evento: ${formData.eventType}
Mensaje: ${formData.message}
    `.trim();

    const whatsappUrl = `https://wa.me/522481059236?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Contáctanos
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Estamos listos para hacer realidad el pastel de tus sueños
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Formulario */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-serif font-bold mb-6">Envíanos un mensaje</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Juan Pérez"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="juan@ejemplo.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="222 123 4567"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Tipo de evento
                  </label>
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="cumpleaños">Cumpleaños</option>
                    <option value="boda">Boda</option>
                    <option value="evento">Evento corporativo</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Cuéntanos sobre tu pastel *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Describe el pastel que deseas: sabor, tamaño, decoración, fecha del evento, etc."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-lg font-bold text-lg hover:bg-pink-700 transition shadow-lg flex items-center justify-center gap-2"
                >
                  <FaWhatsapp className="text-2xl" />
                  Enviar por WhatsApp
                </button>
              </form>
            </div>

            {/* Información de contacto */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-serif font-bold mb-6">Información de Contacto</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-white p-3 rounded-full flex-shrink-0">
                      <FaMapMarkerAlt className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Ubicación</h3>
                      <p className="text-gray-600">
                        Puebla, Puebla, México
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-primary text-white p-3 rounded-full flex-shrink-0">
                      <FaPhone className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Teléfono</h3>
                      <a href="tel:+2481059236" className="text-gray-600 hover:text-primary">
                        (248) 1059236
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-green-500 text-white p-3 rounded-full flex-shrink-0">
                      <FaWhatsapp className="text-xl" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">WhatsApp</h3>
                      <a href="https://wa.me/522481059236" className="text-gray-600 hover:text-primary">
                        Enviar mensaje
                      </a>
                    </div>
                  </div>


                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="text-2xl font-serif font-bold mb-4">Horarios de Atención</h3>
                <div className="space-y-2 text-gray-600">
                  <p><strong>Lunes a Viernes:</strong> 9:00 AM - 7:00 PM</p>
                  <p><strong>Sábados:</strong> 9:00 AM - 6:00 PM</p>
                  <p><strong>Domingos:</strong> 10:00 AM - 3:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
