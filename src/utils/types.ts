export interface Book {
  id: string;
  author: string;
  title: string;
  price: number;
}

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('en-US', { 
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  }).format(value);
