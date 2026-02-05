import { StyleSheet } from 'react-native';
import { Theme } from '../../types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    listContent: {
      padding: 20,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 40,
    },
    emptyIcon: {
      fontSize: 80,
      marginBottom: 20,
    },
    emptyText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 8,
    },
    emptySubtext: {
      fontSize: 16,
      color: theme.textSecondary,
      textAlign: 'center',
      marginBottom: 30,
    },
    backButton: {
      backgroundColor: theme.primary,
      paddingHorizontal: 30,
      paddingVertical: 14,
      borderRadius: 25,
    },
    backButtonPressed: {
      opacity: 0.7,
      transform: [{ scale: 0.95 }],
    },
    backButtonText: {
      color: theme.card,
      fontSize: 16,
      fontWeight: 'bold',
    },
    footer: {
      backgroundColor: theme.card,
      paddingHorizontal: 20,
      paddingVertical: 20,
      borderTopWidth: 2,
      borderTopColor: theme.border,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 10,
    },
    totalContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    totalLabel: {
      fontSize: 20,
      fontWeight: '600',
      color: theme.text,
    },
    totalPrice: {
      fontSize: 28,
      fontWeight: 'bold',
      color: theme.primary,
    },
    checkoutButton: {
      backgroundColor: theme.primary,
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
    },
    checkoutButtonPressed: {
      opacity: 0.7,
      transform: [{ scale: 0.98 }],
    },
    checkoutButtonText: {
      color: theme.card,
      fontSize: 18,
      fontWeight: 'bold',
    },
  });