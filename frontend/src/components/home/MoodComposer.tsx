// 홈 상단 "기분 선택 → 한 줄 남기기" 카드 (2027 리프레시)
// 감정 선택은 선택 사항이며, 선택한 감정 이름을 글쓰기 화면으로 넘겨 미리 선택해 준다.
import React, { useState, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useModernTheme } from '../../contexts/ModernThemeContext';
import { TwemojiImage } from '../common/TwemojiImage';
import { EMOTION_AVATARS } from '../../constants/emotions';

// 홈에서 바로 고를 수 있는 5개 (나머지는 글쓰기 화면에서 20종 전체 선택)
const QUICK_LABELS = ['기쁨이', '편안이', '슬픔이', '불안이', '버럭이'];
const QUICK = QUICK_LABELS
  .map((label) => EMOTION_AVATARS.find((e) => e.label === label))
  .filter((e): e is typeof EMOTION_AVATARS[number] => !!e);

interface Props {
  /** 선택한 감정 라벨(예: '편안이')을 넘긴다. 선택하지 않았으면 undefined */
  onWrite: (emotionLabel?: string) => void;
  disabled?: boolean;
  /** 버튼 문구 (오늘 이미 기록한 경우 등 상태별로 바꿈) */
  ctaLabel?: string;
  /** 한 줄 압축형(재방문 로그인 사용자용): 이모지 5개 + 연필 버튼 */
  compact?: boolean;
}

const MoodComposer: React.FC<Props> = ({ onWrite, disabled, ctaLabel = '한 줄 남기기', compact }) => {
  const { theme } = useModernTheme();
  const c = theme.colors;
  const [selected, setSelected] = useState<string | null>(null);

  const toggle = useCallback((label: string) => {
    setSelected((prev) => (prev === label ? null : label));
  }, []);

  if (compact) {
    return (
      <View style={[styles.wrap, styles.compactWrap, { backgroundColor: c.tint }]}>
        {QUICK.map((e) => {
          const on = selected === e.label;
          return (
            <Pressable
              key={e.id}
              onPress={() => toggle(e.label)}
              accessibilityRole="button"
              accessibilityLabel={`${e.shortName} 선택`}
              accessibilityState={{ selected: on }}
              style={[styles.compactItem, { backgroundColor: c.card, borderColor: on ? c.accent : 'transparent' }]}
            >
              <TwemojiImage emoji={e.emoji} size={28} />
            </Pressable>
          );
        })}
        <Pressable
          onPress={() => onWrite(selected || undefined)}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={ctaLabel}
          style={({ pressed }) => [
            styles.compactCta,
            { backgroundColor: c.accent, opacity: disabled ? 0.5 : pressed ? 0.88 : 1 },
          ]}
        >
          <MaterialCommunityIcons name="pencil-outline" size={22} color={c.onAccent} />
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.wrap, { backgroundColor: c.tint }]}>
      <View style={styles.row}>
        {QUICK.map((e) => {
          const on = selected === e.label;
          return (
            <Pressable
              key={e.id}
              onPress={() => toggle(e.label)}
              accessibilityRole="button"
              accessibilityLabel={`${e.shortName} 선택`}
              accessibilityState={{ selected: on }}
              style={[
                styles.item,
                { backgroundColor: c.card, borderColor: on ? c.accent : 'transparent' },
              ]}
            >
              <TwemojiImage emoji={e.emoji} size={30} />
              <Text
                maxFontSizeMultiplier={1.3}
                numberOfLines={1}
                style={[styles.label, { color: on ? c.accentText : c.text.secondary, fontWeight: on ? '700' : '500' }]}
              >
                {e.shortName}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        onPress={() => onWrite(selected || undefined)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={ctaLabel}
        style={({ pressed }) => [
          styles.cta,
          { backgroundColor: c.accent, opacity: disabled ? 0.5 : pressed ? 0.88 : 1, transform: [{ scale: pressed ? 0.985 : 1 }] },
        ]}
      >
        <MaterialCommunityIcons name="pencil-outline" size={20} color={c.onAccent} />
        <Text maxFontSizeMultiplier={1.3} style={[styles.ctaText, { color: c.onAccent }]}>
          {ctaLabel}
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { marginHorizontal: 16, marginTop: 8, padding: 10, borderRadius: 26 },
  compactWrap: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 6, padding: 8, borderRadius: 22 },
  compactItem: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  compactCta: {
    flex: 1.3,
    height: 48,
    borderRadius: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  row: { flexDirection: 'row' as const, gap: 8 },
  item: {
    flex: 1,
    minHeight: 60,
    borderRadius: 18,
    borderWidth: 2,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 2,
  },
  label: { fontSize: 12, lineHeight: 16 },
  cta: {
    marginTop: 10,
    minHeight: 46,
    borderRadius: 16,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 8,
  },
  ctaText: { fontSize: 16, fontWeight: '700' as const },
});

export default React.memo(MoodComposer);
