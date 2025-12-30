export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  image: string;
  availability: 'In Stock' | 'Low Stock' | 'On Order';
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  subcategories?: Category[];
}

export interface NavItem {
  label: string;
  href: string;
}