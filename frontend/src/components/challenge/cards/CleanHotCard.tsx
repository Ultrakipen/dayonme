import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useModernTheme } from '../../../contexts/ModernThemeContext';
import { getDday } from '../../../utils/challenge';
import { normalizeIcon } from '../../../utils/responsive';

interface Challenge {
  challenge_id: number;
  title: string;
  end_date: string;
  image_urls?: string[];
  tags?: string[];
  participant_count: number;
  like_count?: number;
  comment_count?: number;
  hot_score?: number;
  is_trending?: boolean;
  is_new?: boolean;
}

interface CleanHotCardProps {
  challenge: Challenge;
  index: number;
  onPress: (challenge: Challenge) => void;
  isDarkMode?: boolean;
  onMorePress?: () => void;
}

const formatCount = (count: number): string => {
  if (count >= 10000) return `${Math.floor(count / 1000)}K`;
  if (count >= 1000) return `${(count / 1000).toFixed(1).replace('.0', '')}K`;
  return String(count);
};

export const CleanHotCard = memo<CleanHotCardProps>(({ challenge, index, onPress }) => {
  const { theme } = useModernTheme();
  const dday = challenge.end_date ? getDday(challenge.end_date) : '상시';
  const isEnded = dday === '종료';
  const metrics: { icon: string; value: number; label: string }[] = [
    { icon: 'account-group-outline', value: challenge.participant_count ?? 0, label: '참여' },
    { icon: 'heart-outline', value: challenge.like_count ?? 0, label: '공감' },
    { icon: 'comment-outline', value: challenge.comment_count ?? 0, label: '댓글' },
  ];

  return (
    <View style={[styles.card, { backgroundColor: theme.bg.card, borderColor: theme.bg.border }]}>
      <TouchableOpacity
        onPress={() => onPress(challenge)}
        activeOpacity={0.9}
        style={styles.content}
        accessibilityRole="button"
        accessibilityLabel={`HOT ${index + 1}위 ${challenge.title}`}
      >
        <View style={styles.header}>
          <View style={[styles.pill, { backgroundColor: theme.colors.tint }]}>
            <MaterialCommunityIcons name="fire" size={normalizeIcon(13)} color={theme.colors.accentText} />
            <Text style={[styles.pillText, { color: theme.colors.accentText }]}>HOT #{index + 1}</Text>
          </View>
          {challenge.is_trending || challenge.is_new ? (
            <View style={[styles.pill, { backgroundColor: theme.colors.pill }]}>
              <Text style={[styles.pillText, { color: theme.text.secondary }]}>
                {challenge.is_trending ? '급상승' : 'NEW'}
              </Text>
            </View>
          ) : null}
          <Text style={[styles.dday, { color: theme.text.secondary }]}>{isEnded ? '종료됨' : dday}</Text>
        </View>

        <Text style={[styles.title, { color: theme.text.primary }]} numberOfLines={2}>
          {challenge.title}
        </Text>

        {Array.isArray(challenge.tags) && challenge.tags.length > 0 && (
          <Text style={[styles.tagLine, { color: theme.colors.accentText }]} numberOfLines={1}>
            {challenge.tags.slice(0, 3).map(t => `#${t}`).join(' ')}
          </Text>
        )}

        <View style={styles.footer}>
          {metrics.map(m => (
            <View key={m.icon} style={styles.metricItem} accessible accessibilityLabel={`${m.label} ${m.value}`}>
              <MaterialCommunityIcons name={m.icon} size={normalizeIcon(18)} color={theme.text.secondary} />
              <Text style={[styles.metricText, { color: theme.text.secondary }]}>{formatCount(m.value)}</Text>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    </View>
  );
});

CleanHotCard.displayName = 'CleanHotCard';

const styles = StyleSheet.create({
  card: { borderRadius: 22, borderWidth: 1, overflow: 'hidden' },
  content: { padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  pill: { height: 24, paddingHorizontal: 10, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 3 },
  pillText: { fontSize: 12, fontWeight: '700', lineHeight: 16, includeFontPadding: false },
  dday: { fontSize: 13, fontWeight: '600', marginLeft: 'auto' },
  title: { fontSize: 17, fontWeight: '700', lineHeight: 24, letterSpacing: -0.3 },
  tagLine: { fontSize: 13, marginTop: 6 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 18, marginTop: 14 },
  metricItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  metricText: { fontSize: 13, fontWeight: '600' },
});
