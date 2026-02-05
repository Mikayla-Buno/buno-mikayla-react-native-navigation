import React, { useCallback } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';
import ProductCard from '../../components/ProductCard/ProductCard';
import ThemeToggle from '../../components/ThemeToggle/ThemeToggle';
import { PRODUCTS } from '../../constants/products';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import { getStyles } from './Home.styles';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { getCartCount } = useCart();
  const { theme } = useTheme();
  const styles = getStyles(theme);

  useFocusEffect(
    useCallback(() => {
      return () => {};
    }, [])
  );

  const cartCount = getCartCount();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <ThemeToggle />
        <Pressable
          onPress={() => navigation.navigate('Cart')}
          style={({ pressed }) => [styles.cartButton, pressed && styles.cartButtonPressed]}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
          <Text style={styles.cartButtonText}>Go to Cart</Text>
        </Pressable>
      </View>

      <Text style={styles.title}>Available Products</Text>

      <FlatList
        data={PRODUCTS}
        renderItem={({ item }) => <ProductCard product={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default HomeScreen;