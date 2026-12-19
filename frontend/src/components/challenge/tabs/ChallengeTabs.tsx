import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CHALLENGE_COLORS as COLORS } from '../../../constants/challenge';
import { normalize, normalizeIcon } from '../../../utils/responsive';
import { useModernTheme } from '../../../contexts/ModernThemeContext';

export type ChallengeTab = 'all' | 'hot' | 'my';

interface ChallengeTabsProps {
  activeTab: ChallengeTab;
  onTabChange: (tab: ChallengeTab) => void;
  showMyTab?: boolean;  // 나의 챌린지 탭 표시 여부 (기본값: true)
}

export const ChallengeTabs = memo<ChallengeTabsProps>(({ activeTab, onTabChange, showMyTab = true }) => {
  const { theme, isDark } = useModernTheme();
  if (__DEV__) console.log('📊 ChallengeTabs 렌더링:', { activeTab, showMyTab });

  const items: { key: ChallengeTab; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'hot', label: 'HOT' },
    ...(showMyTab ? [{ key: 'my' as ChallengeTab, label: '나의 챌린지' }] : []),
  ];

  return (
    <View style={styles.tabContainer}>
      {items.map(({ key, label }) => {
        const selected = activeTab === key;
        return (
          <TouchableOpacity
            key={key}
            style={[
              styles.tab,
              {
                backgroundColor: selected ? theme.colors.accent : theme.bg.card,
                borderColor: selected ? theme.colors.accent : theme.bg.border,
              },
            ]}
            onPress={() => onTabChange(key)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            accessibilityLabel={label}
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
        );
      })}
    </View>
  );
});

ChallengeTabs.displayName = 'ChallengeTabs';

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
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
