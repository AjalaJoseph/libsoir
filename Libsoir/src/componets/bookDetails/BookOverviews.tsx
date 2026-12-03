import { View, Text, Image, ImageSourcePropType, StyleSheet, TouchableOpacity } from "react-native";
import { colors, spacing, typography, radius, shadows, layout } from "../../theme";
import { BadgeCheck, Download } from "lucide-react-native";

interface BookOverviewProps {
  cover: ImageSourcePropType;
  title: string;
  author: string;
  rating: number;
  reviews: number;
  pages: number;
  readTime: string;
  language: string;
  isDownloadable: boolean;
  formats: string[];
}

export default function BookOverview({
  cover,
  title,
  author,
  rating,
  reviews,
  pages,
  readTime,
  language,
  isDownloadable,
  formats,
}: BookOverviewProps) {
     const stats = [
    {
      value: `★ ${rating}`,
      label: `${reviews.toLocaleString()} reviews`,
    },
    {
      value: pages.toString(),
      label: "Pages",
    },
    {
      value: readTime,
      label: "Read time",
    },
    {
      value: language,
      label: "Language",
    },
  ];
    return (
    <View style={styles.container}>
      {/* Book Cover */}
      <View style={styles.coverContainer}>
        <Image
          source={cover}
          style={styles.cover}
          resizeMode="cover"
        />
      </View>

      {/* Availability Badges */}
      <View style={styles.badges}>
        {isDownloadable && (
          <TouchableOpacity style={styles.downloadBadge}>
            <Download size={18} color={colors.success}/>
            <Text style={styles.downloadText}>
             Downloadable
            </Text>
          </TouchableOpacity>
        )}

        <View style={styles.formatBadge}>
          <Text style={styles.formatText}>
            {formats.join(" & ")}
          </Text>
        </View>
      </View>

      {/* Book Information */}
      <View style={styles.bookInformation}>
        <Text style={styles.title}>{title}</Text>

        <View style={styles.authorContainer}>
          <Text style={styles.author}>{author}</Text>
          <BadgeCheck
            size={15}
            color={colors.primary}
          />
        </View>
      </View>

      {/* Book Statistics */}
      <View style={styles.statsContainer}>
        {stats.map((item, index) => (
          <View key={item.label} style={styles.statItem}>
            <Text style={styles.statValue}>
              {item.value}
            </Text>

            <Text style={styles.statLabel}>
              {item.label}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal:layout.screenMargin,
    width: "100%",
    alignItems: "center",
  },

  coverContainer: {
    width: 190,
    height: 220,
    backgroundColor: colors.border,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.lg,
    ...shadows.medium
  },

  cover: {
    width: 150,
    height: 195,
  },

  badges: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    marginTop: spacing.lg,
  },

  downloadBadge: {
    flexDirection:"row",
    gap:4,
    backgroundColor: "#a7f0ca",
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.full,
  },

  downloadText: {
    ...typography.bodyMediumEmphasis,
    color: colors.success,
  },

  formatBadge: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
  },

  formatText: {
    color: colors.textSecondary,
    fontSize: 12,
    fontFamily: "Inter_500Medium",
  },

  bookInformation: {
    alignItems: "center",
    marginTop: spacing.sm,
  },

  title: {
    ...typography.headlineLarge,
    color: colors.textPrimary,
    textAlign: "center",
  },

  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },

  author: {
    ...typography.titleMedium,
    color: colors.primary,
  },

  statsContainer: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    marginTop: spacing.lg,
    ...shadows.small
  },

  statItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  statValue: {
    ...typography.labelLarge,
    color: colors.textPrimary,
  },

  statLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    marginTop: 4,
    textAlign: "center",
  },
});
