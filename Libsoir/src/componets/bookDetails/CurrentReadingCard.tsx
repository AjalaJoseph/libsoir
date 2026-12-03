import { View, Text, StyleSheet, Pressable, TouchableOpacity } from "react-native";
import { BookOpen, EyeDashed, ChevronRight, Download, BookOpenText } from "lucide-react-native";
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
        <View>
            <View style={styles.container}>
      {/* Section Heading */}
      <View style={styles.heading}>
        <View style={{borderRadius:radius.full, backgroundColor:colors.primarySoft, alignItems:"center", padding:8, justifyContent:"center", width:50, height:45}}>
             <BookOpen size={20} color={colors.primary}/>
        </View>
       
        <View style={styles.flex2}>
             <Text style={styles.headingTitle}>Currently Reading</Text>
              <Text style={styles.chapter}>{chapter}. page {currentPage} of {totalPages} </Text>
        </View>
       
        <View style={{backgroundColor:colors.primarySoft, borderRadius:radius.md, paddingHorizontal:spacing.sm}}>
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
          <View >
            <Text style={styles.activityLabel}>{bookmarksCount} Bookmarks</Text>
          </View>
          {/* <View style={styles.activityItem}> */}
          <Text>,</Text>
          <View>
            <Text style={styles.activityLabel}> {notesCount} Notes</Text>
          </View>
        </View>
      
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
     
      
        </View>
        <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.readingButton1}>
            <BookOpenText color={colors.surface}/>
            <Text style={styles.readingText1}>Resume Reading</Text>
        </TouchableOpacity>
        <Pressable style={styles.readingButton2}>
            <EyeDashed color={colors.primary}/>
            <Text style={styles.readingText2}>Preview</Text>
        </Pressable>

        <TouchableOpacity style={styles.downloadButton}>
            <Download color={colors.primary}/>
        </TouchableOpacity>
      </View>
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
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom:spacing.sm
  },
  flex2:{
    flexDirection:"column",
    columnGap:0
  },

  headingTitle: {
    fontSize: 18,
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
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },

  progressContainer: {
    height: 10,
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
    marginTop:spacing.md
  },

  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },

  activityValue: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },

  activityLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: colors.textSecondary,
  },

    buttonContainer:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginHorizontal:layout.screenMargin,
        marginTop:spacing.lg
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
   
  },

  jumpButtonText: {
    ...typography.labelSmall,
    fontSize: 14,
    color: colors.primary,
  },

  pressed: {
    opacity: 0.7,
  },
  readingButton1:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"center",
    gap:spacing.sm,
    borderRadius:radius.button,
    backgroundColor:colors.primary,
    padding:spacing.sm
  },
  readingText1:{
    ...typography.bodyMedium,
    color:colors.surface
  },
   readingButton2:{
    flexDirection:"row",
     alignItems:"center",
    justifyContent:"center",
    gap:spacing.sm,
    borderRadius:radius.button,
    backgroundColor:colors.primarySoft,
    padding:spacing.sm
  },
  readingText2:{
    ...typography.bodyMedium,
    color:colors.primary
  },
  downloadButton:{
    backgroundColor:colors.primarySoft,
    borderRadius:radius.sm,
    padding:spacing.xs
  }
});