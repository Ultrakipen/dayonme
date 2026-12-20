// ComfortScreen 검색 모드 컴포넌트
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface SearchModeProps {
  isDark: boolean;
  theme: any;
  currentSearchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onSearch: (query: string) => void;
  onExit: () => void;
}

const POPULAR_SEARCHES = ['위로', '공감', '마음챙김', '일상', '고민'];
const RECOMMENDED_TAGS = ['#힐링', '#응원', '#감사', '#성장', '#사랑', '#희망'];

const SearchMode: React.FC<SearchModeProps> = ({
  isDark,
  theme,
  currentSearchQuery,
  onSearchQueryChange,
  onSearch,
  onExit,
}) => {
  const colors = {
    background: theme.bg.primary,
    card: theme.bg.card,
    text: theme.text.primary,
    textSecondary: theme.text.secondary,
    primary: theme.colors.accent,
    accentText: theme.colors.accentText,
    onAccent: theme.colors.onAccent,
    tint: theme.colors.tint,
    border: theme.bg.border,
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      {/* 검색 헤더 */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onExit}
          style={[styles.backButton, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={[styles.searchInputContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={colors.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="제목, 내용으로 검색..."
            placeholderTextColor={colors.textSecondary}
            value={currentSearchQuery}
            onChangeText={onSearchQueryChange}
            onSubmitEditing={() => {
              if (currentSearchQuery.trim().length > 0) {
                onSearch(currentSearchQuery.trim());
              }
            }}
            autoFocus
            returnKeyType="search"
          />
          {currentSearchQuery.length > 0 && (
            <TouchableOpacity onPress={() => onSearchQueryChange('')} style={styles.clearButton}>
              <MaterialCommunityIcons name="close-circle" size={20} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
        {/* 검색 버튼 */}
        <TouchableOpacity
          onPress={() => {
            if (currentSearchQuery.trim().length > 0) {
              onSearch(currentSearchQuery.trim());
            }
          }}
          style={[styles.searchButton, { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.searchButtonText, { color: colors.onAccent }]}>검색</Text>
        </TouchableOpacity>
      </View>

      {/* 검색 컨텐츠 */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 인기 검색어 */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            인기 검색어
          </Text>
          <View style={[styles.popularCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {POPULAR_SEARCHES.map((item, index) => (
            <TouchableOpacity
              key={`popular-${index}`}
              style={[
                styles.popularItem,
                index < POPULAR_SEARCHES.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.border,
                },
              ]}
              onPress={() => {
                onSearchQueryChange(item);
                onSearch(item);
              }}
            >
              <Text style={[styles.popularRank, { color: colors.accentText }]}>
                {index + 1}
              </Text>
              <Text style={[styles.popularText, { color: colors.text }]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
          </View>
        </View>

        {/* 추천 태그 */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            추천 태그
          </Text>
          <View style={styles.tagsContainer}>
            {RECOMMENDED_TAGS.map((tag, index) => (
              <TouchableOpacity
                key={`tag-${index}`}
                style={[styles.tagButton, { backgroundColor: colors.tint }]}
                onPress={() => {
                  onSearchQueryChange(tag);
                  onSearch(tag);
                }}
              >
                <Text style={[styles.tagText, { color: colors.accentText }]}>
                  {tag}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  searchInputContainer: {
    flex: 1,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 25,
    borderWidth: 1,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 10,
    paddingVertical: 0,
  },
  clearButton: {
    width: 44,
    height: 44,
    marginRight: -12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButton: {
    marginLeft: 8,
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    paddingTop: 20,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
  popularCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  popularItem: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  popularRank: {
    width: 28,
    fontSize: 16,
    fontWeight: '700',
  },
  popularText: {
    fontSize: 15,
    fontWeight: '500',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagButton: {
    height: 36,
    paddingHorizontal: 16,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagText: {
    fontSize: 14,
    fontWeight: '600',
  },
});

export default SearchMode;
