import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useModernTheme } from '../../../hooks/useModernTheme';
import { Card } from '../../../components/common/Card';
import { FONT_SIZES } from '../../../constants';
import { getScale } from '../../../utils/responsive';
import reviewService from '../../../services/api/reviewService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { TwemojiImage } from '../../../components/common/TwemojiImage';
import { EmotionIcon } from '../../../components/common/EmotionIcon';

interface MoodOption {
  emoji: string;
  label: string;
  color: string;
}

// 표시 전용 매핑: 퀵무드 라벨 -> 서버 감정 아이콘 id
const MOOD_ICON_ID: Record<string, number> = {
  '좋음': 1, '평온': 13, '보통': 16, '우울': 4, '불안': 5,
  '설렘': 15, '감사': 9, '슬픔': 3, '화남': 7, '피곤': 19,
};

const STORAGE_KEY = '@mood_pulse_today';

const moods: MoodOption[] = [
  { emoji: '😊', label: '좋음', color: '#4caf50' },
  { emoji: '😌', label: '평온', color: '#81c784' },
  { emoji: '😐', label: '보통', color: '#ffa726' },
  { emoji: '😔', label: '우울', color: '#ef5350' },
  { emoji: '😰', label: '불안', color: '#e57373' },
  { emoji: '🥰', label: '설렘', color: '#f06292' },
  { emoji: '🤗', label: '감사', color: '#ffb74d' },
  { emoji: '😢', label: '슬픔', color: '#64b5f6' },
  { emoji: '😡', label: '화남', color: '#e53935' },
  { emoji: '😴', label: '피곤', color: '#9575cd' },
];

export const QuickMoodPulse: React.FC = React.memo(() => {
  const { colors, isDark } = useModernTheme();
  const scale = getScale(360, 0.9, 1.3);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [globalStats, setGlobalStats] = useState<number>(0);
  const [hasCheckedToday, setHasCheckedToday] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // 오늘 이미 체크했는지 확인 (로컬 저장소)
  useEffect(() => {
    const checkTodayMood = async () => {
      try {
        const today = new Date().toDateString();
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          const { date, mood } = JSON.parse(stored);
          if (date === today) {
            setSelectedMood(mood);
            setHasCheckedToday(true);
            loadGlobalStats();
          }
        }
      } catch (err) {
        console.error('기분 체크 로드 실패:', err);
      }
    };
    checkTodayMood();
  }, []);

  // 실시간 통계 로드
  const loadGlobalStats = useCallback(async () => {
    try {
      const response = await reviewService.getRealTimeStats();
      // API 응답에서 실시간 사용자 수 추출
      const activeUsers = response.data?.activeUsers || 0;
      setGlobalStats(activeUsers);
    } catch (err) {
      console.error('실시간 통계 로드 실패:', err);
      // API 실패 시에도 안전하게 처리
      setGlobalStats(0);
    }
  }, []);

  const handleMoodSelect = useCallback(async (index: number) => {
    // 같은 감정 클릭 시 취소
    if (selectedMood === index) {
      setSelectedMood(null);
      setGlobalStats(0);
      // 로컬 저장소에서 삭제
      try {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setHasCheckedToday(false);
      } catch (err) {
        console.error('기분 취소 실패:', err);
      }
      return;
    }

    // 다른 감정 선택 또는 새로 선택
    setSelectedMood(index);

    // 애니메이션
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.15, duration: 150, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();

    // 로컬 저장 (트래픽 감소)
    try {
      const today = new Date().toDateString();
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ date: today, mood: index }));
      setHasCheckedToday(true);
    } catch (err) {
      console.error('기분 저장 실패:', err);
    }

    // 실시간 통계 로드
    loadGlobalStats();
  }, [selectedMood, scaleAnim, loadGlobalStats]);

  return (
    <Card accessibilityLabel="빠른 기분 체크" style={{ borderRadius: 22, borderWidth: 1, borderColor: colors.border, padding: 14 * scale, shadowOpacity: 0, elevation: 0 }}>
      <View style={[styles.header, { flexDirection: 'row', alignItems: 'center' }]}>
        <View style={{ width: 32 * scale, height: 32 * scale, borderRadius: 16 * scale, backgroundColor: colors.tint, alignItems: 'center', justifyContent: 'center', marginRight: 8 * scale }}><MaterialCommunityIcons name="emoticon-happy-outline" size={18 * scale} color={colors.accentText} /></View>
        <View style={{ flex: 1 }}>
          <Text
            style={[styles.title, { color: colors.text, fontSize: FONT_SIZES.h3 }]}
            accessibilityRole="header"
          >
            지금 기분은?
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary, fontSize: FONT_SIZES.caption }]}>
            {selectedMood !== null
              ? '같은 감정을 다시 누르면 취소'
              : '감정을 선택해보세요'}
          </Text>
        </View>
      </View>

      <View style={styles.moodGrid}>
        {moods.map((mood, index) => {
          const isSelected = selectedMood === index;
          return (
            <TouchableOpacity
              key={index}
              onPress={() => handleMoodSelect(index)}
              style={[
                styles.moodButton,
                {
                  backgroundColor: isSelected
                    ? `${mood.color}20`
                    : colors.surface,
                  borderColor: isSelected ? mood.color : 'transparent',
                  borderWidth: isSelected ? 2 : 0,
                }
              ]}
              activeOpacity={0.7}
              accessible={true}
              accessibilityLabel={`${mood.label} 기분`}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
            >
              <Animated.View
                style={[
                  styles.moodEmojiContainer,
                  isSelected && { transform: [{ scale: scaleAnim }] }
                ]}
              >
                <EmotionIcon emotionId={MOOD_ICON_ID[mood.label]} size={30 * scale} />
              </Animated.View>
              <Text style={[
                styles.moodLabel,
                {
                  color: isSelected ? colors.text : colors.textSecondary,
                  fontSize: FONT_SIZES.caption,
                  fontWeight: isSelected ? '700' : '500'
                }
              ]}>
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {selectedMood !== null && globalStats > 0 && (
        <View
          style={[styles.statsContainer, { backgroundColor: colors.tint }]}
          accessible={true}
          accessibilityLabel={`전 세계 ${globalStats}명이 지금 활동 중`}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
            <TwemojiImage emoji="💬" size={FONT_SIZES.body * scale} style={{ marginRight: 6 * scale }} />
            <Text style={[styles.statsText, { color: colors.text, fontSize: FONT_SIZES.body }]}>
              지금 전 세계 <Text style={{ color: colors.accentText, fontWeight: '700' }}>{globalStats.toLocaleString()}명</Text>이
            </Text>
          </View>
          <Text style={[styles.statsText, { color: colors.text, fontSize: FONT_SIZES.body }]}>
            함께 감정을 기록하고 있어요
          </Text>
        </View>
      )}
    </Card>
  );
});

const styles = StyleSheet.create({
  header: {
    marginBottom: 10,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontWeight: '500',
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'flex-start',
    marginBottom: 8,
    overflow: 'visible',
  },
  moodButton: {
    width: '23%',
    // aspectRatio 0.85는 칸을 내용(이모지+라벨)보다 작게 고정해 내용이 상자 밖으로 삐져나왔고, 글자가 커지면 카드가 그만큼 짧아 마지막 줄이 잘렸다.
    // 높이를 내용에 맞추고(필요 높이는 기본 크기에서 약 212px) 아래 값은 최소 하한으로만 둔다.
    minHeight: 62,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    paddingTop: 8,
    paddingBottom: 4,
    overflow: 'visible',
  },
  moodEmojiContainer: {
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodLabel: {
    textAlign: 'center',
  },
  statsContainer: {
    borderRadius: 12,
    padding: 16,
    marginTop: 4,
  },
  statsText: {
    textAlign: 'center',
    lineHeight: 22,
  },
});
