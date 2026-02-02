export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'cumpleaños' | 'bodas' | 'eventos' | 'cupcakes' | 'postres';
  price: string;
  imageUrl: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  date: string;
}
