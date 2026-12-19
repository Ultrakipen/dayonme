import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CHALLENGE_COLORS as COLORS } from '../../../constants/challenge';
import { normalize, normalizeIcon } from '../../../utils/responsive';
import { useModernTheme } from '../../../contexts/ModernThemeContext';

interface FilterOption {
  key: string;
  label: string;
  icon: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { key: 'latest', label: '최신순', icon: 'clock-outline' },
  { key: 'popular', label: '인기순', icon: 'heart-outline' },
  { key: 'ending_soon', label: '마감임박', icon: 'timer-outline' },
  { key: 'recommended', label: '추천', icon: 'star-outline' }
];

interface ChallengeFiltersProps {
  searchQuery: string;
  sortBy: string;
  onSearchPress: () => void;
  onFilterChange: (type: string, value: string) => void;
}

export const ChallengeFilters = memo<ChallengeFiltersProps>(({
  searchQuery,
  sortBy,
  onSearchPress,
  onFilterChange,
}) => {
  const { theme, isDark } = useModernTheme();

  return (
    <View style={styles.container}>
      {/* 필터 칩 */}
      <View style={styles.filterChipsContainer}>
        {FILTER_OPTIONS.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterChip,
              {
                backgroundColor: sortBy === filter.key
                  ? theme.colors.accent
                  : theme.bg.card,
                borderColor: sortBy === filter.key
                  ? theme.colors.accent
                  : theme.bg.border
              }
            ]}
            onPress={() => onFilterChange('sortBy', filter.key)}
            accessibilityRole="button"
            accessibilityState={{ selected: sortBy === filter.key }}
          >
            <Text style={[
              styles.filterChipText,
              { color: sortBy === filter.key ? theme.colors.onAccent : theme.text.secondary }
            ]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
});

ChallengeFilters.displayName = 'ChallengeFilters';

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 0,
    elevation: 0,
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginBottom: 5,
    minHeight: 38,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
    borderWidth: 0.5,
  },
  searchButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 10,
  },
  searchPlaceholder: {
    flex: 1,
    marginLeft: 10,
    fontSize: normalize(14),
    fontWeight: '500',
    lineHeight: 18,
    textAlignVertical: 'center',
    includeFontPadding: false,
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Roboto',
    }),
    letterSpacing: -0.2,
  },
  filterChipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap', // 글자 크기를 키우거나 서체가 넓어져도 첫/끝 칩이 잘리지 않게 두 줄로 내려온다
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 4,
  },
  filterChip: {
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderRadius: 18,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: normalize(14),
    fontWeight: '600',
    letterSpacing: -0.3,
    textAlignVertical: 'center',
    includeFontPadding: false,
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Roboto',
    }),
    lineHeight: 18,
  },
});
