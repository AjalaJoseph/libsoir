import React from "react";
import { View, Text, Image, Pressable, StyleSheet, ImageSourcePropType,} from "react-native";
import { Star } from "lucide-react-native";
import {colors, typography, spacing, radius, fontFamily,} from "../../theme";

export interface RecommendedBook {
  id: string;
  cover: ImageSourcePropType;
  rating: number;
  genre: string;
  title: string;
  author: string;
}

interface Props {
  book: RecommendedBook;
  onPress: (book: RecommendedBook) => void;
}

const RecommendedBookCard = ({ book, onPress }: Props) => {
  return (
    <Pressable
      onPress={() => onPress(book)}
      style={styles.container}
    >
      {/* Book Cover */}
      <View style={styles.coverWrapper}>
        <Image
          source={book.cover}
          style={styles.cover}
          resizeMode="cover"
        />

        {/* Rating Badge */}
        <View style={styles.ratingBadge}>
          <Star size={12} color={colors.success} fill={colors.success}/>
          <Text style={styles.ratingText}>
            {book.rating.toFixed(1)}
          </Text>
        </View>
      </View>

      {/* Genre */}
      <View style={styles.genreBadge}>
        <Text style={styles.genreText} numberOfLines={1}>
          {book.genre}
        </Text>
      </View>

      {/* Book Details */}
      <Text style={styles.title} numberOfLines={1}>
        {book.title}
      </Text>

      <Text style={styles.author} numberOfLines={1}>
        {book.author}
      </Text>
    </Pressable>
  );
};

export default RecommendedBookCard;

const styles = StyleSheet.create({
  container: {
    width: 132,
    gap: spacing.sm,
  },

  coverWrapper: {
    width: "100%",
    height: 194,
    borderRadius: radius.md,
    overflow: "hidden",
    backgroundColor: colors.background,
  },

  cover: {
    width: "100%",
    height: "100%",
  },

  ratingBadge: {
    position: "absolute",
    bottom: spacing.sm,
    left: spacing.sm,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.full,
  },

  ratingText: {
    fontFamily: fontFamily.semiBold,
    fontSize: 11,
    color: colors.textPrimary,
  },

  genreBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    maxWidth: "100%",
  },

  genreText: {
    ...typography.labelSmall,
    color: colors.primary,
  },

  title: {
    ...typography.bodyMediumEmphasis,
    color: colors.textPrimary,
  },

  author: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    
  },
});
