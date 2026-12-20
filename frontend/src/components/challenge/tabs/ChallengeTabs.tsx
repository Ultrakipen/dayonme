import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CHALLENGE_COLORS as COLORS } from '../../../constants/challenge';
import { normalize, normalizeIcon } from '../../../utils/responsive';
import { useModernTheme } from '../../../contexts/ModernThemeContext';

export type ChallengeTab = 'all' | 'hot' | 'my';

export type ChallengeChipKey = 'all' | 'hot' | 'my' | 'popular' | 'ending_soon' | 'recommended' | 'completed';

interface ChallengeTabsProps {
  activeTab: ChallengeTab;
  sortBy: string;
  statusFilter: 'active' | 'completed';
  onChipPress: (key: ChallengeChipKey) => void;
  showMyTab?: boolean;  // 나의 챌린지 칩 표시 여부 (기본값: true)
}

export const ChallengeTabs = memo<ChallengeTabsProps>(({ activeTab, sortBy, statusFilter, onChipPress, showMyTab = true }) => {
  const { theme } = useModernTheme();

  const items: { key: ChallengeChipKey; label: string; selected: boolean }[] = [
    { key: 'all', label: '전체', selected: activeTab === 'all' && statusFilter === 'active' && (sortBy === 'latest' || !sortBy) },
    { key: 'hot', label: 'HOT', selected: activeTab === 'hot' },
    ...(showMyTab ? [{ key: 'my' as ChallengeChipKey, label: '나의 챌린지', selected: activeTab === 'my' }] : []),
    { key: 'popular', label: '인기순', selected: activeTab === 'all' && statusFilter === 'active' && sortBy === 'popular' },
    { key: 'ending_soon', label: '마감임박', selected: activeTab === 'all' && statusFilter === 'active' && sortBy === 'ending_soon' },
    { key: 'recommended', label: '추천', selected: activeTab === 'all' && statusFilter === 'active' && sortBy === 'recommended' },
    { key: 'completed', label: '끝난 챌린지', selected: activeTab === 'all' && statusFilter === 'completed' },
  ];

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabContainer}
        keyboardShouldPersistTaps="handled"
      >
        {items.map(({ key, label, selected }) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.tab,
              {
                backgroundColor: selected ? theme.colors.accent : theme.bg.card,
                borderColor: selected ? theme.colors.accent : theme.bg.border,
              },
            ]}
            onPress={() => onChipPress(key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={key === 'my' ? '나의 챌린지' : label}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.tabText,
                { color: selected ? theme.colors.onAccent : theme.text.secondary },
                selected && styles.tabTextActive,
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
});

ChallengeTabs.displayName = 'ChallengeTabs';

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 8,
  },
  tab: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
  },
  tabTextActive: {
    fontWeight: '700',
  },
});
