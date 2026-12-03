import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography, radius, layout, shadows } from "../../theme";

interface BookSpecificationsProps {
  publisher?: string;
  publicationDate?: string;
  isbn?: string;
  fileSize?: string;
}

export default function BookSpecifications({
  publisher,
  publicationDate,
  isbn,
  fileSize,
}: BookSpecificationsProps) {
  const specifications = [
    { label: "Publisher", value: publisher },
    { label: "Publication Date", value: publicationDate },
    { label: "ISBN-13", value: isbn },
    { label: "File Size", value: fileSize },
  ];

  const availableSpecifications = specifications.filter(
    (item) => item.value
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Book Specifications</Text>

      <View style={styles.grid}>
        {availableSpecifications.map((item) => (
          <View key={item.label} style={styles.specificationCard}>
            <Text style={styles.label}>{item.label}</Text>

            <Text style={styles.value} numberOfLines={2}>
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal:layout.screenMargin,
    marginTop: spacing.xl,
  },

  heading: {
    ...typography.headlineMedium,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },

  specificationCard: {
    width: "48%",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    minHeight: 68,
    justifyContent: "center",
    ...shadows.small
  },

  label: {
    ...typography.labelSmall,
    color: colors.textSecondary,
    marginBottom: 4,
  },

  value: {
    fontSize: 13,
    fontFamily: "Inter_600SemiBold",
    color: colors.black,
  },
});
