import { colors, typography, spacing, radius, layout,shadows, fontFamily } from "../../theme";
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable, ImageSourcePropType } from "react-native";
import { Clock3, Play } from "lucide-react-native";
interface ContinueReadingProps {
  cover: ImageSourcePropType;
  chapter: string;
  title: string;
  author: string;
  progress: number;
  timeRemaining: string;
}
const ContinueReading =({ title,author, cover, progress,  chapter,  timeRemaining}:ContinueReadingProps) =>{
    const progressValue = Math.min(100, Math.max(0,progress))
    return(
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={{color:colors.textPrimary, ...typography.headlineMedium}}>Continue Reading</Text>
                <Text style={{color:colors.textSecondary, ...typography.labelSmall}}>1 book active</Text>
            </View>
            <View style={styles.bookContainer}>
                <View style={styles.content}>
                    <View style={styles.coverWrapper}>
                        <Image source={cover} style={styles.cover} resizeMode="cover"/>
                    </View>
                     <View style={styles.details}>
                        <View style={styles.chapterBadge}>
                            <Text style={styles.chapterText} numberOfLines={1}>
                            {chapter}
                            </Text>
                        </View>

                        <Text style={styles.title} numberOfLines={2}>
                            {title}
                        </Text>

                        <Text style={styles.author} numberOfLines={1}>
                            {author}
                        </Text>

                    <View style={styles.progressSection}>
                        <View style={styles.progressInfo}>
                        <Text style={styles.progressText}>
                            {progressValue}% completed
                        </Text>

                        <View style={styles.timeWrapper}>
                            <Clock3
                            size={13}
                            color={colors.textSecondary}
                            />
                            <Text style={styles.timeText}>
                            {timeRemaining}
                            </Text>
                        </View>
                        </View>
                        <View style={styles.progressTrack}>
                        <View
                            style={[
                            styles.progressFill,
                            { width: `${progressValue}%` },
                            ]}
                        />
                        </View>
                    </View>
                     </View>
      
      
                </View>
                <Pressable
        // onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Continue reading ${title}`}
      >
        <Play
          size={17}
          color={colors.white}
          fill={colors.white}
        />

        <Text style={styles.buttonText}>
          Continue Reading
        </Text>
      </Pressable>
                </View>
                
            </View>
        // </View>
    )
}

export default ContinueReading

const styles = StyleSheet.create({
    container:{
        marginHorizontal: layout.screenMargin,
        marginVertical:14
    },
    header:{
        flexDirection: "row",
        alignItems:"center",
        justifyContent:"space-between"
    },
    bookContainer:{
        backgroundColor:colors.surface,
        borderRadius:radius.md,
        marginVertical:spacing.md,
        padding:spacing.lg,
        borderColor:colors.border,
        ...shadows.small

    },
    content:{
        flexDirection:"row",
        gap:spacing.md
    },
    coverWrapper: {
    width: 88,
    height: 132,
    borderRadius: radius.sm,
    overflow: "hidden",
    backgroundColor: colors.background,
  },
    cover: {
    width: "100%",
    height: "100%",
    },
    details: {
    flex: 1,
    justifyContent: "space-between",
  },

  chapterBadge: {
    alignSelf: "flex-start",
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
    maxWidth: "100%",
  },

  chapterText: {
    ...typography.labelSmall,
    color: colors.primary,
  },

  title: {
    ...typography.titleMedium,
    color: colors.textPrimary,
    marginVertical:spacing.xs,
  },

  author: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },

  progressSection: {
    gap: spacing.sm,
  },

  progressInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.xs,
  },

  progressText: {
    ...typography.bodyMediumEmphasis,
    color: colors.primary,
    
  },

  timeWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },

  timeText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    fontSize:11
  },

  progressTrack: {
    height: spacing.sm,
    backgroundColor: colors.border,
    borderRadius: radius.full,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: radius.full,
  },

  button: {
    height: 45,
    marginTop:spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },

  buttonPressed: {
    backgroundColor: colors.primaryPressed,
    opacity: 0.5,
  },

  buttonText: {
    ...typography.labelLarge,
    color: colors.white,
  },
})