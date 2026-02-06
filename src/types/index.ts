import { ImageSourcePropType } from 'react-native';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: ImageSourcePropType | string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Theme {
  background: string;
  card: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  border: string;
  shadow: string;
}