import React from "react";
import {View, Text, FlatList, Pressable, StyleSheet,} from "react-native";
import { ChevronRight } from "lucide-react-native";
import { colors, typography, spacing, layout,} from "../../theme";

import RecommendedBookCard, { RecommendedBook} from "./RecommendedBookCard";


interface Props {
  books: RecommendedBook[];
  onBookPress: (book: RecommendedBook) => void;
  onSeeAll: () => void;
}

const RecommendedBooks = ({books, onBookPress, onSeeAll,}: Props) => {
  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.heading}>
            Recommended For You
          </Text>

          <Text style={styles.subtitle}>
            Based on your taste in literary fiction
          </Text>
        </View>

        <Pressable
          onPress={onSeeAll}
          style={styles.seeAll}
        >
          <Text style={styles.seeAllText}>See all</Text>
          <ChevronRight
            size={17}
            color={colors.primary}
          />
        </Pressable>
      </View>

      {/* Horizontal Book List */}
      <FlatList
        data={books}
        horizontal
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <RecommendedBookCard
            book={item}
            onPress={onBookPress}
          />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => (
          <View style={{ width: spacing.md }} />
        )}
      />
    </View>
  );
};

export default RecommendedBooks;

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: layout.screenMargin,
  },

  headerText: {
    flex: 1,
    gap: 2,
  },

  heading: {
    ...typography.titleMedium,
    fontSize: 18,
    color: colors.textPrimary,
  },

  subtitle: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },

  seeAll: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },

  seeAllText: {
    ...typography.bodyMediumEmphasis,
    color: colors.primary,
  },

  listContent: {
    paddingHorizontal: layout.screenMargin,
  },
});
