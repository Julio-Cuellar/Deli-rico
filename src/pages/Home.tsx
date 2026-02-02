import { Hero } from '../components/home/Hero';
import { ProductCard } from '../components/products/ProductCard';
import { products } from '../data/products';

export function Home() {
  const featuredProducts = products.filter(p => p.featured);

  return (
    <div>
      <Hero />
      
      {/* Productos Destacados */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold text-gray-800 mb-4">
              Nuestros Pasteles Destacados
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada pastel es una obra de arte elaborada con ingredientes premium 
              y mucho cariño para hacer de tu celebración algo especial
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/productos"
              className="inline-block bg-primary text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-pink-700 transition shadow-lg"
            >
              Ver Todos los Productos
            </a>
          </div>
        </div>
      </section>

      {/* Sección ¿Por qué elegirnos? */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-serif font-bold text-center text-gray-800 mb-16">
            ¿Por qué Deli Rico?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg">
                🎂
              </div>
              <h3 className="text-2xl font-bold mb-4">100% Caseros</h3>
              <p className="text-gray-600 text-lg">
                Todos nuestros pasteles son elaborados artesanalmente 
                con recetas tradicionales y mucho amor
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg">
                ⭐
              </div>
              <h3 className="text-2xl font-bold mb-4">Ingredientes Premium</h3>
              <p className="text-gray-600 text-lg">
                Usamos solo ingredientes de la más alta calidad 
                y frescura para garantizar el mejor sabor
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg">
                🚚
              </div>
              <h3 className="text-2xl font-bold mb-4">Entrega a Domicilio</h3>
              <p className="text-gray-600 text-lg">
                Llevamos tu pastel directamente a tu puerta 
                en perfectas condiciones y a tiempo
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Llamado a la acción final */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-serif font-bold mb-6">
            ¿Listo para endulzar tu día?
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            Contáctanos ahora y cotiza el pastel perfecto para tu celebración
          </p>
          <a
            href="/contacto"
            className="inline-block bg-white text-primary px-10 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition shadow-xl transform hover:scale-105"
          >
            Contactar Ahora 📱
          </a>
        </div>
      </section>
    </div>
  );
}
