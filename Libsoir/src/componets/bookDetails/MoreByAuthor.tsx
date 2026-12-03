import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Pressable,
  ImageSourcePropType,
} from "react-native";
import { colors, radius, typography, layout, spacing } from "../../theme";

export interface AuthorBook {
  id: string;
  title: string;
  cover: ImageSourcePropType;
  pages: number;
  rating?: number;
}

interface MoreByAuthorProps {
  author: string;
  books: AuthorBook[];
  onBookPress: (book: AuthorBook) => void;
  onViewAll: () => void;
}

export default function MoreByAuthor({
  author,
  books,
  onBookPress,
  onViewAll,
}: MoreByAuthorProps) {
  if (books.length === 0) return null;

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <Text style={styles.heading} numberOfLines={1}>
          More by {author}
        </Text>

        <Pressable onPress={onViewAll}>
          <Text style={styles.viewAll}>View all</Text>
        </Pressable>
      </View>

      {/* Books Carousel */}
      <FlatList
        data={books}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => (
          <View style={{ width: spacing.md }} />
        )}
        renderItem={({ item }) => (
          <Pressable
            style={styles.bookCard}
            onPress={() => onBookPress(item)}
          >
            <View style={styles.coverContainer}>
              <Image
                source={item.cover}
                style={styles.cover}
                resizeMode="cover"
              />
            </View>

            <Text style={styles.bookTitle} numberOfLines={1}>
              {item.title}
            </Text>

            <Text style={styles.bookMetadata} numberOfLines={1}>
              {item.pages} pages
              {item.rating != null ? ` • ${item.rating.toFixed(1)} ★` : ""}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal:layout.screenMargin,
    marginTop: spacing.xl,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },

  heading: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },

  viewAll: {
    fontSize: 12,
    fontFamily: "Inter_600SemiBold",
    color: colors.primary,
  },

  listContent: {
    paddingRight: spacing.md,
  },

  bookCard: {
    width: 116,
  },

  coverContainer: {
    width: 116,
    height: 165,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    overflow: "hidden",
  },

  cover: {
    width: "100%",
    height: "100%",
  },

  bookTitle: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },

  bookMetadata: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: colors.textSecondary,
    marginTop: 3,
  },
});
