import React, { useState } from "react";
import {View, Text,  Pressable, StyleSheet,} from "react-native";
import { Quote, ChevronDown, ChevronUp } from "lucide-react-native";
import { colors, spacing, radius, layout, shadows, typography, fontFamily } from "../../theme";

interface Props {
  quote?: string;
  quoteAuthor?: string;
  description?: string;
}

const BookDetailsSections =({quote, quoteAuthor, description,}: Props) =>{
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.container}>

      {/* Book Quote */}
      {quote ? (
        <View style={styles.quoteCard}>
          <View style={styles.quoteHeader}>
           <Text style={styles.quoteText}>
            "{quote}"
          </Text>
            
          </View>

          {quoteAuthor ? (
            <Text style={styles.quoteAuthor}>
              - {quoteAuthor}
            </Text>
          ) : null}
        </View>
      ) : null}

      {/* About this Book */}
      {description ? (
        <View style={styles.aboutCard}>
          <Text style={styles.aboutTitle}>
            About this Book
          </Text>

          <Text
            style={styles.description}
            numberOfLines={expanded ? undefined : 3}
          >
            {description}
          </Text>

          <Pressable
            onPress={function () {
              setExpanded(!expanded);
            }}
            style={styles.readMore}
          >
            <Text style={styles.readMoreText}>
              {expanded ? "Read less" : "Read more"}
            </Text>

            {expanded ? (
              <ChevronUp size={15} color={colors.primary} />
            ) : (
              <ChevronDown size={15} color={colors.primary} />
            )}
          </Pressable>
        </View>
      ) : null}

    </View>
  );
}

export default BookDetailsSections;

const styles = StyleSheet.create({
  container: {
    marginHorizontal:layout.screenMargin,
    marginTop:spacing.xl,
    gap: spacing.md,
  },

  quoteCard: {
    backgroundColor: colors.primarySoft,
    padding: spacing.lg,
    borderRadius: radius.md,
    gap: spacing.sm,
    ...shadows.small
  },

  quoteHeader: {
    flexDirection: "row",
    // alignItems: "center",
    justifyContent: "space-between",
  },

  
  quoteText: {
    fontFamily: fontFamily.reader,
    fontSize: 16,
    lineHeight: 23,
    fontStyle: "italic",
    color: colors.black,
  },

  quoteAuthor: {
    ...typography.labelSmall,
    paddingLeft:spacing.sm,
    color: colors.textSecondary,
  },

  aboutCard: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: radius.md,
    marginTop:10,
    gap: spacing.sm,
    ...shadows.small
  },

  aboutTitle: {
    ...typography.headlineMedium,
    color: colors.textPrimary,
  },

  description: {
    ...typography.bodyMedium,
    fontSize:15,
    color: colors.textSecondary,
  },

  readMore: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
  },

  readMoreText: {
    ...typography.bodyMediumEmphasis,
    color: colors.primary,
  },
});
