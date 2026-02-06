import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { Product } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { getStyles } from './ProductCard.styles';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Image source={product.image} style={styles.productImage} resizeMode="cover" />
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {product.description}
        </Text>
        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          <View style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View ›</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
};

export default ProductCard;