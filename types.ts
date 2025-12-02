export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  benefits: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export enum PageState {
  HOME = 'HOME',
  SHOP = 'SHOP',
  ADVISOR = 'ADVISOR',
  ABOUT = 'ABOUT'
}