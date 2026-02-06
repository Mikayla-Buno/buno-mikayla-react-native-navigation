import { StyleSheet } from 'react-native';
import { Theme } from '../../types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: theme.border,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    emoji: {
      fontSize: 40,
      marginRight: 12,
    },
    productImage: {
      width: 60,
      height: 60,
      borderRadius: 8,
      marginRight: 12,
      resizeMode: 'cover',
    },
    infoContainer: {
      flex: 1,
    },
    name: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 4,
    },
    price: {
      fontSize: 14,
      color: theme.textSecondary,
      marginBottom: 4,
    },
    subtotal: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.primary,
    },
    quantityContainer: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    button: {
      backgroundColor: theme.primary,
      width: 36,
      height: 36,
      borderRadius: 18,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonPressed: {
      opacity: 0.7,
      transform: [{ scale: 0.95 }],
    },
    buttonText: {
      color: theme.card,
      fontSize: 20,
      fontWeight: 'bold',
    },
    quantity: {
      fontSize: 18,
      fontWeight: 'bold',
      color: theme.text,
      marginHorizontal: 16,
      minWidth: 30,
      textAlign: 'center',
    },
  });