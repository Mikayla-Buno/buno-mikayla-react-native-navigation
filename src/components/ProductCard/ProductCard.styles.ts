import { StyleSheet } from 'react-native';
import { Theme } from '../../types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 16,
      marginBottom: 16,
      borderWidth: 2,
      borderColor: theme.border,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 5,
    },
    emoji: {
      fontSize: 48,
      textAlign: 'center',
      marginBottom: 12,
    },
    productImage: {
      width: '100%',
      height: 200,
      borderRadius: 12,
      marginBottom: 12,
      resizeMode: 'cover',
    },
    infoContainer: {
      marginBottom: 12,
    },
    name: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 4,
    },
    description: {
      fontSize: 12,
      color: theme.textSecondary,
      marginBottom: 8,
    },
    price: {
      fontSize: 20,
      fontWeight: 'bold',
      color: theme.primary,
    },
    button: {
      backgroundColor: theme.primary,
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 12,
      alignItems: 'center',
    },
    buttonPressed: {
      opacity: 0.7,
      transform: [{ scale: 0.98 }],
    },
    buttonText: {
      color: theme.card,
      fontSize: 14,
      fontWeight: 'bold',
    },
  });