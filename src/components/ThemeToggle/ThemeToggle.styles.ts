import { StyleSheet } from 'react-native';
import { Theme } from '../../types';

export const getStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.card,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 25,
      borderWidth: 2,
      borderColor: theme.border,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 3,
    },
    pressed: {
      opacity: 0.7,
      transform: [{ scale: 0.95 }],
    },
    icon: {
      fontSize: 20,
      marginRight: 8,
    },
    text: {
      fontSize: 14,
      fontWeight: '600',
      color: theme.text,
    },
  });