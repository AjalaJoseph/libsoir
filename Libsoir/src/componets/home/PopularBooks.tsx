import React from "react";
import {View, Text, StyleSheet, Pressable,} from "react-native";
import { TrendingUp } from "lucide-react-native";
import { colors, typography, spacing, radius, layout,fontFamily, shadows,} from "../../theme";
import PopularBookCard, {PopularBook} from "./PopularBooksCard";

interface Props {
  books: PopularBook[];
  onBookPress: (book: PopularBook) => void;
  onBookmarkPress: (book: PopularBook) => void;
}

const PopularThisWeek = ({books, onBookPress, onBookmarkPress}: Props) => {
  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.heading}>
            Popular This Week
          </Text>

          <Text style={styles.subtitle}>
            Most read across the community
          </Text>
        </View>

        <View style={styles.trendingBadge}>
          <TrendingUp
            size={13}
            color={colors.primary}
          />

          <Text style={styles.trendingText}>
            Trending
          </Text>
        </View>
      </View>

      {/* Popular Books */}
      <View style={styles.bookList}>
        {books.map((book) => (
          <PopularBookCard
            key={book.id}
            book={book}
            onPress={onBookPress}
            onBookmarkPress={onBookmarkPress}
          />
        ))}
      </View>
    </View>
  );
};

export default PopularThisWeek;

const styles = StyleSheet.create({
  container: {
    gap: spacing.lg,
    marginTop:spacing.xl
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: layout.screenMargin,
  },

  headerText: {
    gap: 2,
  },

  heading: {
    ...typography.titleMedium,
    fontSize: 18,
    color: colors.textPrimary,
  },

  subtitle: {
    ...typography.labelSmall,
    color: colors.textSecondary,
  },

  trendingBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: colors.primarySelected,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.full,
  },

  trendingText: {
    fontFamily: fontFamily.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },

  bookList: {
    marginHorizontal: layout.screenMargin,
    gap: spacing.sm,
  },
});
