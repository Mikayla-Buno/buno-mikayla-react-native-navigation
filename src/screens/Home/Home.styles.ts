import { StyleSheet } from 'react-native';
import { Theme } from '../../types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingVertical: 16,
      backgroundColor: theme.card,
      borderBottomWidth: 2,
      borderBottomColor: theme.border,
    },
    cartButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.primary,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 25,
      position: 'relative',
    },
    cartButtonPressed: {
      opacity: 0.7,
      transform: [{ scale: 0.95 }],
    },
    cartIcon: {
      fontSize: 20,
      marginRight: 8,
    },
    cartButtonText: {
      color: theme.card,
      fontSize: 14,
      fontWeight: 'bold',
    },
    badge: {
      position: 'absolute',
      top: -6,
      right: -6,
      backgroundColor: '#F44336',
      borderRadius: 12,
      minWidth: 24,
      height: 24,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: theme.card,
    },
    badgeText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontWeight: 'bold',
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
  });