// data/ThemeContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeColors {
  background: string;
  card: string;
  text: string;
  subText: string;
  border: string;
  primary: string;
  secondary: string;
  danger: string;
  success: string;
  warning: string;
  inputBackground: string;
  modalBackground: string;
}

interface ThemeContextType {
  colors: ThemeColors;
  mode: 'light' | 'dark';
  toggle: () => void;
  setMode: (mode: 'light' | 'dark') => void;
}

const lightColors: ThemeColors = {
  background: '#F4F6F8',
  card: '#FFFFFF',
  text: '#333333',
  subText: '#666666',
  border: '#E0E0E0',
  primary: '#2E7D32',
  secondary: '#2196F3',
  danger: '#D32F2F',
  success: '#388E3C',
  warning: '#FF6B35',
  inputBackground: '#F8F8F8',
  modalBackground: '#FFFFFF',
};

const darkColors: ThemeColors = {
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  subText: '#B0B0B0',
  border: '#333333',
  primary: '#4CAF50',
  secondary: '#64B5F6',
  danger: '#F44336',
  success: '#66BB6A',
  warning: '#FF9800',
  inputBackground: '#2D2D2D',
  modalBackground: '#252525',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [mode, setMode] = useState<'light' | 'dark'>(systemColorScheme || 'light');

  useEffect(() => {
    loadSavedTheme();
  }, []);

  const loadSavedTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('theme_mode');
      if (savedTheme) {
        setMode(savedTheme as 'light' | 'dark');
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    }
  };

  const saveTheme = async (theme: 'light' | 'dark') => {
    try {
      await AsyncStorage.setItem('theme_mode', theme);
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  };

  const toggle = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    saveTheme(newMode);
  };

  const setThemeMode = (newMode: 'light' | 'dark') => {
    setMode(newMode);
    saveTheme(newMode);
  };

  const colors = mode === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ 
      colors, 
      mode, 
      toggle, 
      setMode: setThemeMode 
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}