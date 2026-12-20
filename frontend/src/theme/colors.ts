// theme/colors.ts - 모던 스타일 컬러 시스템
export const Colors = {
  // Primary Colors (브랜드 컬러)
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9', // 미사용 레거시 팔레트(실제 브랜드 색은 theme.colors.primary)
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  
  // Gradient Colors (그라데이션)
  gradient: {
    primary: ['#5566DD', '#4A5AD0'],
    secondary: ['#f093fb', '#f5576c'],
    warm: ['#ffecd2', '#fcb69f'],
    cool: ['#a8edea', '#fed6e3'],
  },
  
  // Neutral Colors
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  
  // Semantic Colors
  success: {
    50: '#f0fdf4',
    500: '#22c55e',
    600: '#16a34a',
  },
  
  warning: {
    50: '#fffbeb',
    500: '#f59e0b',
    600: '#d97706',
  },
  
  error: {
    50: '#fef2f2',
    500: '#ef4444',
    600: '#dc2626',
  },
  
  info: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
  },
  
  // App-specific Colors
  app: {
    blue: '#0ea5e9',
    lightBlue: '#e0f2fe',
    darkGray: '#374151',
    mediumGray: '#9ca3af',
    lightGray: '#e5e7eb',
    background: '#f9fafb',
    white: '#ffffff',
    black: '#111827',
    red: '#ef4444',
  },
  
  // Dark Mode Colors (2026 트렌드: OLED 최적화 + 계층 구분 개선)
  dark: {
    background: '#0F0F16',     // 2027 리프레시: 남색 기운의 검정
    surface: '#262633',        // 카드보다 한 단계 밝은 내부 표면(알약/칩)
    card: '#1A1A24',           // 카드 레이어
    cardUnread: '#23274A',     // 읽지 않은 카드 강조
    border: '#2A2A38',         // 테두리
    text: '#F2F2F6',           // 본문
    textSecondary: '#B8B8C6',  // 보조 텍스트
    textTertiary: '#9A9AAC',   // 3차 텍스트
  },
  
  // Light Mode Colors (2026 모바일 트렌드: 소프트하고 눈부심 없는 색상)
  light: {
    background: '#F2F2FA',    // 2027 리프레시: 라벤더 기운의 배경
    surface: '#F2F2FA',       // 알약/칩 표면
    card: '#FFFFFF',          // 오프화이트 카드 (눈부심 방지, 기존 #FFFFFF)
    cardUnread: '#F8F9FF',    // 읽지 않은 카드 강조
    border: '#E4E4F0',        // 부드러운 테두리
    text: '#16161D',          // 메인 텍스트
    textSecondary: '#565664', // 보조 텍스트
    textTertiary: '#6A6A78',  // 3차 텍스트
  },
};

export type ColorTheme = 'light' | 'dark';