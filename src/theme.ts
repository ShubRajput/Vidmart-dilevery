export const theme = {
  colors: {
    primary: '#10b981',
    primaryDark: '#059669',
    primaryLight: '#d1fae5',
    secondary: '#3b82f6',
    background: '#f9fafb',
    surface: '#ffffff',
    text: {
      primary: '#111827',
      secondary: '#6b7280',
      light: '#9ca3af',
    },
    status: {
      pending: '#f59e0b',
      confirmed: '#3b82f6',
      picked: '#8b5cf6',
      delivered: '#10b981',
      cancelled: '#ef4444',
    },
    border: '#e5e7eb',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
  },
};

export type Theme = typeof theme;
