import React from "react";
import {View, Text, Image, Pressable, StyleSheet, ImageSourcePropType} from "react-native";
import { Bookmark } from "lucide-react-native";
import {colors, typography, spacing, radius, fontFamily, shadows,} from "../../theme";

export interface PopularBook {
  id: string;
  cover: ImageSourcePropType;
  title: string;
  author: string;
  genre: string;
  format: string;
  isBookmarked: boolean;
}

interface Props {
  book: PopularBook;
  onPress: (book: PopularBook) => void;
  onBookmarkPress: (book: PopularBook) => void;
}

const PopularBookCard = ({book, onPress, onBookmarkPress,}: Props) => {

  return (
    <Pressable
      onPress={() => onPress(book)}
      style={({ pressed }) => [styles.container,pressed && styles.pressed,]}
    >
     
      {/* Book Cover */}
      <View style={styles.coverWrapper}>
        <Image
          source={book.cover}
          style={styles.cover}
          resizeMode="cover"
        />
      </View>

      {/* Book Information */}
      <View style={styles.details}>
        <Text style={styles.title} numberOfLines={1}>
          {book.title}
        </Text>

        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>

        <View style={styles.metadata}>
          <View style={styles.genreBadge}>
            <Text style={styles.genreText} numberOfLines={1}>
              {book.genre}
            </Text>
          </View>

          <View style={styles.formatBadge}>
            <Text style={styles.formatText}>
              {book.format}
            </Text>
          </View>
        </View>
      </View>

      {/* Bookmark */}
      <Pressable
        onPress={(event) => {
          event.stopPropagation();
          onBookmarkPress(book);
        }}
        hitSlop={10}
        style={styles.bookmarkButton}
        accessibilityRole="button"
        accessibilityLabel={ book.isBookmarked ? "Remove bookmark": "Bookmark book" }
      >
        <Bookmark
          size={20}
          color={book.isBookmarked? colors.primary: colors.textSecondary}
          fill={book.isBookmarked? colors.primary : "transparent"
          }
          strokeWidth={1.8}
        />
      </Pressable>
    </Pressable>
  );
};

export default PopularBookCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.card,
    gap: spacing.md,
    minHeight: 96,
    ...shadows.small
  },

  pressed: {
    opacity: 0.8,
  },



  coverWrapper: {
    width: 65,
    height: 78,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.background,
  },

  cover: {
    width: "100%",
    height: "100%",
  },

  details: {
    flex: 1,
    gap: 3,
    minWidth: 0,
  },

  title: {
    ...typography.titleMedium,
    color: colors.textPrimary,
  },

  author: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },

  metadata: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    marginTop: 2,
  },

  genreBadge: {
    backgroundColor: colors.primarySelected,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    maxWidth: "75%",
  },

  genreText: {
    fontFamily: fontFamily.medium,
    fontSize: 10,
    color: colors.textSecondary,
  },

  formatBadge: {
    backgroundColor: colors.primarySelected,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },

  formatText: {
    fontFamily: fontFamily.medium,
    fontSize: 10,
    color: colors.textSecondary,
  },

  bookmarkButton: {
    padding: 3,
    justifyContent: "center",
    alignItems: "center",
  },
});
