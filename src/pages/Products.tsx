import { useState } from 'react';
import { ProductCard } from '../components/products/ProductCard';
import {CategoryFilter} from '../components/products/CategoryFilter';
import { products } from '../data/products';

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Filtrar productos por categoría y búsqueda
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'todos' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Hero Section */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">
            Nuestro Catálogo
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
            Descubre nuestros deliciosos pasteles caseros hechos con amor y los mejores ingredientes
          </p>
          
          {/* Barra de búsqueda */}
          <div className="max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="🔍 Buscar pasteles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 rounded-full text-gray-800 text-lg focus:outline-none focus:ring-4 focus:ring-pink-300 shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Filtros y Productos */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filtros de categoría */}
          <CategoryFilter 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          {/* Contador de resultados */}
          <p className="text-center text-gray-600 mb-8">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
          </p>

          {/* Grid de productos */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-6xl mb-4">😔</p>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                No encontramos productos
              </h3>
              <p className="text-gray-600">
                Intenta con otra búsqueda o categoría
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Llamado a la acción */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-4">
            ¿No encuentras lo que buscas?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            ¡Podemos crear un pastel personalizado solo para ti!
          </p>
          <a
            href="/contacto"
            className="inline-block bg-primary text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-pink-700 transition shadow-lg"
          >
            Solicitar Pastel Personalizado
          </a>
        </div>
      </section>
    </div>
  );
}
