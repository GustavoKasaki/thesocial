export const colors = {
  // Primary colors
  primary: {
    50: '#f0faf7',
    100: '#d9f0e8',
    200: '#b3e0d6',
    300: '#8ccec1',
    400: '#75bbaa',
    500: '#65b893',
    600: '#52a081',
    700: '#41876d',
    800: '#316e58',
    900: '#1f4839'
  },

  // Secondary colors
  secondary: {
    50: '#f5fbf8',
    100: '#e6f6f0',
    200: '#c7ede4',
    300: '#a8e3d5',
    400: '#9ae1c7',
    500: '#94e5ae',
    600: '#76d195',
    700: '#5fbe7d',
    800: '#45a066',
    900: '#2d6643'
  },

  // Neutral colors
  neutral: {
    50: '#f5f8f9',
    100: '#e8f0f2',
    200: '#d1e1e6',
    300: '#b9d1d9',
    400: '#8fa5ad',
    500: '#4f878c',
    600: '#476f76',
    700: '#3f5762',
    800: '#374f5a',
    900: '#1f2c33'
  },

  // Status colors
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',

  // Semantic colors
  background: '#fbfbfe',
  foreground: '#111827',
  border: '#e5e7eb',
  input: '#f3f4f6',
  placeholder: '#9ca3af',
  text: '#040316',
  subtext: '#aaaaaa',
  cell: '#D9D9D9'
} as const

export type Colors = typeof colors
