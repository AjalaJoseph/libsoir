import { View, Text, StyleSheet, Pressable } from "react-native";
import { BookOpen, Eye, ChevronRight, Download } from "lucide-react-native";
import { colors, spacing, typography, radius, layout, shadows } from "../../theme";
interface CurrentReadingCardProps {
  chapter: string;
  progress: number;
  currentPage: number;
  totalPages: number;
  bookmarksCount: number;
  notesCount: number;
  onJumpToLastPage: () => void;
}

export default function CurrentReadingCard({
  chapter,
  progress,
  currentPage,
  totalPages,
  bookmarksCount,
  notesCount,
  onJumpToLastPage,
}: CurrentReadingCardProps) {
    const safeProgress = Math.min(100, Math.max(0, progress));
     return (
    <View style={styles.container}>
      {/* Section Heading */}
      <View style={styles.heading}>
        <BookOpen/>
        <View style={styles.flex2}>
             <Text style={styles.headingTitle}>Currently Reading</Text>
              <Text style={styles.chapter}>{chapter}. page {currentPage} of {totalPages} </Text>
        </View>
       
        <View>
            <Text style={styles.progressText}>
          {Math.round(safeProgress)}%
        </Text>
        </View>
      </View>


      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View
          style={[
            styles.progressFill,
            { width: `${safeProgress}%` },
          ]}
        />
      </View>


      {/* Reading Activity */}
      <View style={styles.activityContainer}>
        <View style={styles.activityItem}>
          <Download size={18} color={colors.primary} />
          <View>
            <Text style={styles.activityValue}>
              {bookmarksCount}
            </Text>
            <Text style={styles.activityLabel}>Bookmarks</Text>
          </View>
        </View>

        <View style={styles.activityItem}>
          <Eye size={18} color={colors.primary} />
          <View>
            <Text style={styles.activityValue}>
              {notesCount}
            </Text>
            <Text style={styles.activityLabel}>Notes</Text>
          </View>
        </View>

        <View style={styles.pageInfo}>
          <Text style={styles.pageInfoLabel}>Last page</Text>
          <Text style={styles.pageInfoValue}>{currentPage}</Text>
        </View>
      </View>

      {/* Jump to Last Page */}
      <Pressable
        onPress={onJumpToLastPage}
        style={({ pressed }) => [
          styles.jumpButton,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.jumpButtonText}>
          Jump to last page
        </Text>
        <ChevronRight size={17} color={colors.primary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    padding: spacing.lg,
    marginHorizontal:layout.screenMargin,
    marginTop: spacing.lg,
    ...shadows.small
  },

  heading: {
    flexDirection: "row",
    // alignItems: "center",
    justifyContent: "space-between",
  },
  flex2:{
    flexDirection:"column",
    columnGap:0
  },

  headingTitle: {
    fontSize: 16,
    fontFamily: "Inter_600SemiBold",
    color: colors.textPrimary,
  },

  progressText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: colors.primary,
  },

  chapter: {
    fontSize: 13,
    fontFamily: "Inter_500Medium",
    color: colors.textSecondary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },

  progressContainer: {
    height: 7,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },

  pageText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: colors.textSecondary,
    marginTop: spacing.sm,
  },

  activityContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginTop: spacing.lg,
    paddingTop: spacing.md,
  },

  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },

  activityValue: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.textPrimary,
  },

  activityLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: colors.textSecondary,
  },

  pageInfo: {
    alignItems: "flex-end",
  },

  pageInfoLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: colors.textSecondary,
  },

  pageInfoValue: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.textPrimary,
  },

  jumpButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    backgroundColor: colors.primarySoft,
    paddingVertical: spacing.md,
    borderRadius: radius.button,
    marginTop: spacing.lg,
  },

  jumpButtonText: {
    fontSize: 14,
    fontFamily: "Inter_600SemiBold",
    color: colors.primary,
  },

  pressed: {
    opacity: 0.7,
  },
});