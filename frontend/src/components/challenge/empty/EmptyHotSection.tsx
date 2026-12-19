import React, { memo } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useModernTheme } from '../../../contexts/ModernThemeContext';

interface EmptyHotSectionProps {
  isDarkMode?: boolean;
}

export const EmptyHotSection = memo<EmptyHotSectionProps>(({ isDarkMode = false }) => {
  const { theme } = useModernTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.bg.card, borderColor: theme.bg.border }]}>
      <MaterialCommunityIcons name="fire-off" size={48} color={theme.text.secondary} />
      <Text style={[styles.text, { color: theme.text.secondary }]}>
        아직 HOT 챌린지가 없습니다
      </Text>
    </View>
  );
});

EmptyHotSection.displayName = 'EmptyHotSection';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
    borderRadius: 22,
    borderWidth: 1,
  },
  text: {
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
    fontWeight: '500',
    lineHeight: 22,
    letterSpacing: -0.2,
    textAlignVertical: 'center',
    includeFontPadding: false,
    fontFamily: Platform.select({
      ios: 'System',
      android: 'Roboto',
    }),
  },
});
