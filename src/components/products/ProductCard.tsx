import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
        {product.featured && (
          <span className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            ⭐ Destacado
          </span>
        )}
      </div>
      
      <div className="p-6">
        <span className="text-sm text-gray-500 uppercase tracking-wide font-semibold">
          {product.category}
        </span>
        <h3 className="text-2xl font-serif font-bold text-gray-800 mt-2 mb-3">
          {product.name}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex justify-between items-center mt-6">
          <span className="text-primary font-bold text-xl">
            {product.price}
          </span>
          <button className="bg-primary text-white px-6 py-2 rounded-full hover:bg-pink-700 transition shadow-md hover:shadow-lg">
            Cotizar
          </button>
        </div>
      </div>
    </div>
  );
}
