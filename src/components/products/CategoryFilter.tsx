interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const categories = [
    { value: 'todos', label: 'Todos', emoji: '🎂' },
    { value: 'cumpleaños', label: 'Cumpleaños', emoji: '🎉' },
    { value: 'bodas', label: 'Bodas', emoji: '💍' },
    { value: 'eventos', label: 'Eventos', emoji: '🎊' },
    { value: 'cupcakes', label: 'Cupcakes', emoji: '🧁' },
    { value: 'postres', label: 'Postres', emoji: '🍰' },
  ];

  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onCategoryChange(category.value)}
          className={`px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 ${
            selectedCategory === category.value
              ? 'bg-primary text-white shadow-lg'
              : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
          }`}
        >
          <span className="mr-2">{category.emoji}</span>
          {category.label}
        </button>
      ))}
    </div>
  );
}
