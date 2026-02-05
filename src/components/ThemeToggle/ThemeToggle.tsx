import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { getStyles } from './ThemeToggle.styles';

const ThemeToggle = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const styles = getStyles(theme);

  return (
    <Pressable
      onPress={toggleTheme}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <Text style={styles.icon}>{isDark ? '☀️' : '🌙'}</Text>
      <Text style={styles.text}>{isDark ? 'Light' : 'Dark'}</Text>
    </Pressable>
  );
};

export default ThemeToggle;