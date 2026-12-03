import { colors, typography, spacing, radius, layout,shadows, fontFamily } from "../../theme";
import { View, Text, StyleSheet } from "react-native";
import { Quote } from "lucide-react-native";
interface QuoteCardProps {
  quote: string;
  author: string;
}
const BookQuote = ({quote, author}:QuoteCardProps) =>{
    return(
        <View style= {styles.container}>
            <View style={styles.iconWrapper}>
        <Quote
          size={18}
          color={colors.primary}
          fill={colors.primary}
          strokeWidth={1.5}
        />
      </View>

      {/* Quote Text & Author */}
      <View style={styles.textContainer}>
        <Text style={styles.quoteText}>“{quote}”</Text>
        <Text style={styles.authorText}>— {author}</Text>
      </View>
        </View>
    )
}
 export default BookQuote

 const styles = StyleSheet.create({
    container:{
        flexDirection: "row",
        alignItems: "flex-start",
        backgroundColor:colors.primarySelected,
        borderLeftWidth: 5,
        borderLeftColor:colors.primary,
        borderRadius:radius.md,
        marginHorizontal:layout.screenMargin,
        marginVertical:spacing.xs,
        gap:spacing.sm,
        paddingHorizontal:layout.screenMargin,
        paddingVertical:14,
         ...shadows.medium,
    },
     iconWrapper: {
        marginTop:2,
    },
    textContainer: {
        flex: 1,
        gap: spacing.sm,
    },
   quoteText: {
    fontFamily: fontFamily.reader,
    fontSize: 14,
    lineHeight: 23,
    fontStyle: "italic",
    color: colors.textPrimary,
  },
  authorText: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginTop:5
  },
 })