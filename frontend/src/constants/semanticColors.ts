// 시맨틱 색상 상수 - HomeScreen 및 전체 앱에서 사용
// 다크모드/라이트모드 대응 색상 정의

export const SEMANTIC_COLORS = {
  // 브랜드 색상
  primary: '#5566DD',
  primaryLight: '#8590EA',
  primaryDark: '#4A5AD0',

  // 보조 색상
  secondary: '#6B7280',
  secondaryLight: '#9CA3AF',
  secondaryDark: '#4B5563',

  // 상태 색상
  success: '#10B981',
  successLight: '#34D399',
  warning: '#F59E0B',
  warningLight: '#FBBF24',
  error: '#EF4444',
  errorLight: '#F87171',
  info: '#0EA5E9',
  infoLight: '#38BDF8',

  // 보라색 계열 (브랜드 악센트)
  purple: '#5566DD',
  purpleLight: '#9AA6FF',
  purpleDark: '#4A5AD0',

  // 중립 색상
  shadow: '#000000',
  white: '#FFFFFF',

  // 테두리
  border: '#E4E4F0',
  borderLight: '#EEEEF6',
  borderDark: '#2A2A38',
} as const;

// 다크모드 전용 색상
export const DARK_COLORS = {
  background: '#0F0F16',
  backgroundSecondary: '#1A1A24',
  card: '#1A1A24',
  cardHover: '#262633',
  surface: '#262633',
  surfaceHover: '#2E2E3E',

  // 보라색 계열 (다크모드)
  purple: '#23274A',
  purpleLight: '#2E3466',
  purpleAccent: '#9AA6FF',

  // 텍스트
  text: '#F2F2F6',
  textSecondary: '#B8B8C6',
  textTertiary: '#9A9AAC',

  // 하이라이트
  highlight: 'rgba(154, 166, 255, 0.15)',
  highlightBorder: '#9AA6FF',
} as const;

// 라이트모드 전용 색상
export const LIGHT_COLORS = {
  background: '#F2F2FA',
  backgroundSecondary: '#FFFFFF',
  card: '#FFFFFF',
  cardHover: '#F2F2FA',
  surface: '#FFFFFF',
  surfaceHover: '#EAEAF5',

  // 보라색 계열 (라이트모드)
  purple: '#E7EAFF',
  purpleLight: '#EEF0FF',
  purpleAccent: '#5566DD',

  // 텍스트
  text: '#16161D',
  textSecondary: '#565664',
  textTertiary: '#6A6A78',

  // 하이라이트
  highlight: '#E7EAFF',
  highlightBorder: '#5566DD',
} as const;

// 그림자 설정
export const SHADOW_STYLES = {
  small: {
    shadowColor: SEMANTIC_COLORS.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  medium: {
    shadowColor: SEMANTIC_COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 12,
    elevation: 2,
  },
  large: {
    shadowColor: SEMANTIC_COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.09,
    shadowRadius: 18,
    elevation: 4,
  },
} as const;

// 투명도 색상 헬퍼
export const withAlpha = (hex: string, alpha: number): string => {
  const alphaHex = Math.round(alpha * 255).toString(16).padStart(2, '0');
  return `${hex}${alphaHex}`;
};

// 타입 내보내기
export type SemanticColorKey = keyof typeof SEMANTIC_COLORS;
export type DarkColorKey = keyof typeof DARK_COLORS;
export type LightColorKey = keyof typeof LIGHT_COLORS;
