import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-gray-800 mb-6 animate-fade-in">
            Endulza tu día
          </h1>
          <p className="text-xl md:text-3xl text-gray-600 mb-4 font-light">
            con los mejores pasteles caseros
          </p>
          <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
            Cada pastel es elaborado con amor, dedicación y los ingredientes más frescos 
            para hacer de tu celebración algo inolvidable
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/productos"
              className="bg-primary text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-pink-700 transition shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Ver Catálogo 🎂
            </Link>
            <Link
              to="/contacto"
              className="bg-white text-primary border-2 border-primary px-10 py-4 rounded-full text-lg font-semibold hover:bg-primary hover:text-white transition shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Cotizar Ahora
            </Link>
          </div>
        </div>
      </div>

      {/* Decoración con emojis */}
      <div className="absolute top-20 left-10 text-6xl opacity-20 animate-pulse">🧁</div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-20 animate-pulse delay-75">🍰</div>
      <div className="absolute top-40 right-20 text-5xl opacity-20 animate-pulse delay-150">🎂</div>
    </section>
  );
}
