export interface Product {
  id: string;
  name: string;
  nameUk: string;
  category: Category;
  description: string;
  descriptionUk: string;
  shortDesc: string;
  shortDescUk: string;
  price: number;
  rating: number;
  ratingCount: number;
  img: string;
  ingredients: string[];
  sizes: Size[];
  popular?: boolean;
  new?: boolean;
}

export type Category =
  | 'all'
  | 'cappuccino'
  | 'machiato'
  | 'latte'
  | 'americano'
  | 'espresso'
  | 'mocha';

export type Size = 'S' | 'M' | 'L';

export interface CartItem {
  id: string;
  productId: string;
  size: Size;
  qty: number;
  addedAt: number;
}

export interface Address {
  id: string;
  label: string;
  address: string;
  note?: string;
  isDefault?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  balance: number;
  loyaltyStars: number;
}

export type OrderStatus = 'preparing' | 'prepared' | 'onTheWay' | 'delivered' | 'cancelled';
export type DeliveryMethod = 'delivery' | 'pickup' | 'dineIn';
export type PaymentMethod = 'wallet' | 'card' | 'cash';

export interface OrderLine {
  id: string;
  productId: string;
  name: string;
  nameUk: string;
  img: string;
  size: Size;
  qty: number;
  unitPrice: number;
}

export interface Order {
  id: string;
  createdAt: number;
  status: OrderStatus;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  address?: Address;
  items: OrderLine[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  eta: number;
  courierName?: string;
  courierAvatar?: string;
}

export type Locale = 'en' | 'uk';
export type Theme = 'light' | 'dark';
