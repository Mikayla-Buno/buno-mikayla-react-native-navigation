import { StyleSheet } from 'react-native';
import { Theme } from '../../types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: theme.text,
      paddingHorizontal: 20,
      paddingVertical: 16,
    },
    listContent: {
      paddingHorizontal: 20,
      paddingBottom: 20,
    },
    itemContainer: {
      flexDirection: 'row',
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.border,
    },
    emoji: {
      fontSize: 36,
      marginRight: 12,
    },
    itemInfo: {
      flex: 1,
    },
    itemName: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 4,
    },
    itemQuantity: {
      fontSize: 12,
      color: theme.textSecondary,
    },
    itemPrice: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.primary,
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
    summaryContainer: {
      marginBottom: 20,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    summaryLabel: {
      fontSize: 16,
      color: theme.textSecondary,
    },
    summaryValue: {
      fontSize: 16,
      color: theme.text,
      fontWeight: '500',
    },
    divider: {
      height: 2,
      backgroundColor: theme.border,
      marginVertical: 12,
    },
    totalLabel: {
      fontSize: 22,
      fontWeight: 'bold',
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
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 5,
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