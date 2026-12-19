import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useModernTheme } from '../../../contexts/ModernThemeContext';

type EmptyType = 'created' | 'participating';

interface EmptyMyChallengeProps {
  type: EmptyType;
  onButtonPress: () => void;
}

export const EmptyMyChallenge = memo<EmptyMyChallengeProps>(({ type, onButtonPress }) => {
  const { theme } = useModernTheme();
  const isCreated = type === 'created';

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name={isCreated ? 'crown-outline' : 'heart-outline'}
        size={64}
        color={theme.text.secondary}
      />
      <Text style={[styles.title, { color: theme.text.primary }]}>
        {isCreated ? '아직 만든 챌린지가 없어요' : '아직 참여한 챌린지가 없어요'}
      </Text>
      <Text style={[styles.description, { color: theme.text.secondary }]}>
        {isCreated
          ? '나만의 챌린지를 만들어\n다른 사람들과 함께 도전해보세요!'
          : '관심있는 챌린지를 찾아\n함께 도전해보세요!'}
      </Text>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.colors.accent }]}
        onPress={onButtonPress}
        accessibilityRole="button"
      >
        <View style={styles.gradient}>
          <MaterialCommunityIcons
            name={isCreated ? 'plus' : 'magnify'}
            size={20}
            color={theme.colors.onAccent}
          />
          <Text style={[styles.buttonText, { color: theme.colors.onAccent }]}>
            {isCreated ? '챌린지 만들기' : '챌린지 둘러보기'}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
});

EmptyMyChallenge.displayName = 'EmptyMyChallenge';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  button: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  gradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
  },
});
