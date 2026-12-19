import React, { memo, useRef, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, ScrollView, ActivityIndicator, AccessibilityInfo } from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useModernTheme } from '../../../contexts/ModernThemeContext';
import { CHALLENGE_COLORS as COLORS, getGradientColors } from '../../../constants/challenge';
import { getDday, formatDate, getStatusColor } from '../../../utils/challenge';
import { getImageProps, IMAGE_SIZES } from '../../../utils/imageOptimization';
import { normalize, normalizeIcon } from '../../../utils/responsive';

// 숫자 포맷팅 함수: 큰 숫자를 간결하게 표시
const formatCount = (count: number): string => {
  if (count >= 1000000) {
    return `${Math.floor(count / 1000000)}M`;
  }
  if (count >= 10000) {
    return `${Math.floor(count / 1000)}K`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace('.0', '')}K`;
  }
  return count.toString();
};

interface Challenge {
  challenge_id: number;
  creator_id?: number;
  title: string;
  description: string;
  category: string;
  start_date: string;
  end_date: string;
  status: 'active' | 'upcoming' | 'completed';
  participant_count: number;
  is_participating: boolean;
  max_participants?: number;
  progress?: number;
  tags?: string[];
  like_count?: number;
  comment_count?: number;
  progress_entry_count?: number;
  image_urls?: string[];
  current_streak?: number;
  created_by_user?: boolean;
}

interface GoalChallengeCardProps {
  challenge: Challenge;
  index: number;
  onPress: (challenge: Challenge) => void;
  isDarkMode?: boolean;
}

export const GoalChallengeCard = memo<GoalChallengeCardProps>(({
  challenge,
  index: _index,
  onPress,
  isDarkMode: parentIsDarkMode
}) => {
  // console.log(`🎯 카드 렌더링 - ${challenge.title}: 댓글 ${challenge.comment_count}, 좋아요 ${challenge.like_count}`);
  const { theme, isDark } = useModernTheme();
  const isDarkMode = parentIsDarkMode !== undefined ? parentIsDarkMode : isDark;
  const scaleValue = useRef(new Animated.Value(1)).current;
  const participatingPulse = useRef(new Animated.Value(1)).current;
  const [imageLoadStates, setImageLoadStates] = useState<boolean[]>([]);

  // 이미지 상태 초기화 및 프리로드
  useEffect(() => {
    // 이미지 URL이 변경되면 로딩 상태 초기화
    setImageLoadStates([]);

    if (challenge.image_urls && challenge.image_urls.length > 0) {
      FastImage.preload([{
        uri: getImageProps(challenge.image_urls[0], 'card').uri,
        priority: FastImage.priority.high
      }]);
    }
  }, [challenge.image_urls, challenge.challenge_id]);

  // 모션 줄이기 설정이면 눌림 효과 끔
  const reduceMotionRef = useRef(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(v => { reduceMotionRef.current = !!v; }).catch(() => {});
  }, []);

  const handlePressIn = () => {
    if (reduceMotionRef.current) return;
    Animated.spring(scaleValue, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 40,
      bounciness: 0,
    }).start();
  };
  const handlePressOut = () => {
    if (reduceMotionRef.current) { scaleValue.setValue(1); return; }
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  // 참여 중일 때 펄스 효과 - 최적화
  useEffect(() => {
    let animation: Animated.CompositeAnimation | null = null;
    if (challenge.is_participating) {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(participatingPulse, {
            toValue: 1.08,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(participatingPulse, {
            toValue: 1,
            duration: 1200,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
    } else {
      participatingPulse.setValue(1);
    }
    return () => {
      if (animation) animation.stop();
    };
  }, [challenge.is_participating, participatingPulse]);
  return (
    <Animated.View
      style={[
        styles.challengeCard,
        {
          transform: [{ scale: scaleValue }],
          backgroundColor: theme.bg.card,
          borderColor: theme.bg.border,
        }
      ]}
    >
      <TouchableOpacity
        onPress={() => onPress(challenge)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        style={styles.challengeCardContent}
      >
        {/* 상단 상태 알약 + D-day */}
        {(() => {
          const endTarget = challenge.status === 'upcoming' ? challenge.start_date : challenge.end_date;
          const ddayResult = getDday(endTarget);
          const isEnded = ddayResult === '종료' || challenge.status === 'completed';
          const dayNum = ddayResult === 'D-Day' ? 0 : ddayResult.startsWith('D-') ? parseInt(ddayResult.slice(2), 10) : NaN;
          const isActuallyActive = challenge.status === 'active' && !isEnded;
          const isSoon = isActuallyActive && !isNaN(dayNum) && dayNum <= 7;
          const pillLabel = isEnded
            ? '종료'
            : challenge.status === 'upcoming'
              ? '시작 전'
              : challenge.is_participating
                ? '참여 중'
                : isSoon
                  ? '마감 임박'
                  : '진행 중';
          const pillBg = isEnded ? theme.colors.pill : isSoon ? theme.colors.warningBg : theme.colors.tint;
          const pillFg = isEnded ? theme.text.secondary : isSoon ? theme.colors.warningText : theme.colors.accentText;
          return (
            <View style={styles.challengeCardHeader}>
              <View style={[styles.statusPill, { backgroundColor: pillBg }]}>
                <Text style={[styles.statusPillText, { color: pillFg }]}>{pillLabel}</Text>
              </View>
              <Text style={[styles.ddayLabel, { color: theme.text.secondary }]}>
                {isEnded ? '종료됨' : ddayResult}
              </Text>
              {challenge.progress !== undefined && (
                <View style={styles.progressInline}>
                  <MaterialCommunityIcons name="target" size={normalizeIcon(12)} color={theme.colors.accentText} />
                  <Text style={[styles.ddayLabel, { color: theme.colors.accentText }]}>{challenge.progress}%</Text>
                </View>
              )}
            </View>
          );
        })()}

        {/* 제목 */}
        <Text style={[styles.challengeTitle, { color: theme.text.primary }]} numberOfLines={2}>
          {challenge.title}
        </Text>

        {/* 해시태그 */}
        {Array.isArray(challenge.tags) && challenge.tags.length > 0 && (
          <Text style={[styles.tagLine, { color: theme.colors.accentText }]} numberOfLines={1}>
            {challenge.tags.slice(0, 3).map(t => `#${t}`).join(' ')}
          </Text>
        )}

        {/* 이미지 (있을 때만) */}
        {challenge.image_urls && challenge.image_urls.length > 0 && (
          <View style={styles.cardImageContainer}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              scrollEnabled={challenge.image_urls.length > 1}
              decelerationRate="fast"
            >
              {challenge.image_urls.map((url, index) => {
                const isLoading = imageLoadStates[index] === true;
                const setLoad = (v: boolean) => setImageLoadStates(prev => {
                  const next = [...prev];
                  next[index] = v;
                  return next;
                });
                return (
                  <View key={`${challenge.challenge_id}-img-${index}`} style={styles.imageWrapper}>
                    {isLoading && (
                      <View style={[styles.skeletonImage, { backgroundColor: theme.colors.pill }]}>
                        <ActivityIndicator size="small" color={theme.colors.accentText} />
                      </View>
                    )}
                    <FastImage
                      source={{
                        uri: getImageProps(url, 'card').uri,
                        priority: index === 0 ? FastImage.priority.high : FastImage.priority.normal,
                        cache: FastImage.cacheControl.web
                      }}
                      style={[styles.cardImage, isLoading && { opacity: 0 }]}
                      resizeMode={FastImage.resizeMode.cover}
                      onLoadStart={() => setLoad(true)}
                      onLoad={() => setLoad(false)}
                      onError={() => setLoad(false)}
                    />
                  </View>
                );
              })}
            </ScrollView>
          </View>
        )}

        {/* 하단 지표 한 줄: 인원 / 공감 / 댓글 (아이콘+숫자) */}
        <View style={styles.challengeCardFooter}>
          <View
            style={styles.metricItem}
            accessible
            accessibilityLabel={`참여 ${challenge.participant_count}명`}
          >
            <MaterialCommunityIcons name="account-group-outline" size={normalizeIcon(18)} color={theme.text.secondary} />
            <Text style={[styles.metricText, { color: theme.text.secondary }]}>
              {formatCount(challenge.participant_count)}
            </Text>
          </View>
          <View
            style={styles.metricItem}
            accessible
            accessibilityLabel={`공감 ${challenge.like_count ?? 0}`}
          >
            <MaterialCommunityIcons name="heart-outline" size={normalizeIcon(18)} color={theme.text.secondary} />
            <Text style={[styles.metricText, { color: theme.text.secondary }]}>
              {formatCount(challenge.like_count ?? 0)}
            </Text>
          </View>
          <View
            style={styles.metricItem}
            accessible
            accessibilityLabel={`댓글 ${challenge.comment_count ?? 0}`}
          >
            <MaterialCommunityIcons name="comment-outline" size={normalizeIcon(18)} color={theme.text.secondary} />
            <Text style={[styles.metricText, { color: theme.text.secondary }]}>
              {formatCount(challenge.comment_count ?? 0)}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

    </Animated.View>
  );
}, (prevProps, nextProps) => {
  // 성능 최적화: 주요 데이터만 비교하여 불필요한 리렌더링 방지
  return (
    prevProps.challenge.challenge_id === nextProps.challenge.challenge_id &&
    prevProps.challenge.is_participating === nextProps.challenge.is_participating &&
    prevProps.challenge.participant_count === nextProps.challenge.participant_count &&
    prevProps.challenge.like_count === nextProps.challenge.like_count &&
    prevProps.challenge.comment_count === nextProps.challenge.comment_count &&
    prevProps.challenge.progress_entry_count === nextProps.challenge.progress_entry_count &&
    prevProps.challenge.progress === nextProps.challenge.progress &&
    prevProps.challenge.status === nextProps.challenge.status &&
    prevProps.isDarkMode === nextProps.isDarkMode &&
    JSON.stringify(prevProps.challenge.image_urls) === JSON.stringify(nextProps.challenge.image_urls)
  );
});

GoalChallengeCard.displayName = 'GoalChallengeCard';

const styles = StyleSheet.create({
  challengeCard: {
    marginBottom: 0,
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
  },
  challengeCardContent: {
    padding: 16,
  },
  statusPill: {
    height: 24,
    paddingHorizontal: 10,
    borderRadius: 12,
    justifyContent: 'center',
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 16,
    includeFontPadding: false,
  },
  ddayLabel: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  progressInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginLeft: 'auto',
  },
  tagLine: {
    fontSize: 13,
    lineHeight: 20,
    marginTop: 2,
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    minHeight: 24,
  },
  metricText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  challengeCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'nowrap',
    marginBottom: 10,
    gap: 8,
  },
  activeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: 'rgba(107, 114, 128, 0.15)',
    borderWidth: 0.5,
    borderColor: 'rgba(107, 114, 128, 0.3)',
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: -0.2,
    lineHeight: 14,
  },
  challengeCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 12,
  },
  challengeTitle: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  ddayContainer: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  ddayText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
    lineHeight: 14,
  },
  miniProgressBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    gap: 3,
  },
  miniProgressText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: -0.1,
    lineHeight: 14,
  },
  tagsScrollView: {
    marginBottom: 3,
    marginTop: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
  },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 14,
    marginRight: 6,
    borderWidth: 1,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
    letterSpacing: -0.2,
  },
  cardImageContainer: {
    marginTop: 10,
  },
  imageWrapper: {
    position: 'relative',
    width: 180,
    height: 130,
    marginRight: 10,
  },
  cardImage: {
    width: 180,
    height: 130,
    borderRadius: 12,
  },
  skeletonImage: {
    position: 'absolute',
    width: 180,
    height: 130,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  textCard: {
    width: '100%' as any,
    minHeight: 130,
    padding: 16,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  textCardDecoIcon: {
    position: 'absolute' as const,
    right: -8,
    top: -8,
  },
  textCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 26,
    textAlign: 'center',
    letterSpacing: -0.3,
    marginBottom: 12,
  },
  textCardTagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  textCardTag: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  participantInfoContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
    flex: 1,
  },
  participantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  participantContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
  },

  // 참여자 수
  participantText: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
    lineHeight: 18,
  },
  socialInteractionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
  },
  socialInteractionText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 0,
    marginRight: 0,
    letterSpacing: -0.1,
    lineHeight: 18,
  },
  participatingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(16, 185, 129, 0.95)',
    paddingHorizontal: 3,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 1 },
  },
  participatingBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: 'white',
    letterSpacing: -0.2,
    lineHeight: 14,
    marginLeft: 3,
  },
  participatingButton: {
    opacity: 0.9,
  },
  joinButton: {
    borderRadius: 22,
    overflow: 'hidden',
    shadowColor: COLORS.shadowColor,
    shadowOpacity: 0.4,
    elevation: 8,
  },
  joinButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  joinButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.1,
    lineHeight: 20,
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

