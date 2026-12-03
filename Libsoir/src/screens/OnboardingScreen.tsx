import React from "react";
import { View, Text, Pressable, ScrollView, Image, StyleSheet,} from "react-native";
import { BookOpen, CloudOff, ArrowRight, FileUp, BookmarkPlus,} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, typography, spacing, radius } from "../theme";


interface OnboardingScreenProps {
  onOpenLibsoir: () => void;
  onImportBook: () => void;
}

const logoImage = require('../../assets/images/Libsoir_App_Icon-removebg-preview.png');

const FeatureItem = ({icon, title, description}: FeatureItemProps) => {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIcon}>
        {icon}
      </View>

      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>

        <Text style={styles.featureDescription}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const OnboardingScreen = ({ onOpenLibsoir, onImportBook,}: OnboardingScreenProps) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} >
        <View style={styles.container}>

          {/* Logo */}
          <View style={styles.logoContainer}>
            <Image source={logoImage} style={styles.logo} resizeMode="contain"/>
          </View>

          {/* App introduction */}
          <View style={styles.intro}>
            <Text style={styles.appName}>Libsoir</Text>
            <Text style={styles.description}>
              Your personal offline-first digital library
            </Text>
          </View>

          {/* Features */}
          <View style={styles.featuresCard}>
            <FeatureItem
              icon={<CloudOff size={21} color={colors.primary} />}
              title="Read Anywhere Offline"
              description="Your EPUB & PDF books stored locally on device."
            />

            <FeatureItem
              icon={<BookOpen size={21} color={colors.primary} />}
              title="Distraction-Free Reader"
              description="Comfortable serif typography & custom themes."
            />

            <FeatureItem
              icon={<BookmarkPlus size={21} color={colors.primary} />}
              title="Notes & Bookmarks"
              description="Save highlights and thoughts without losing your place."
            />
          </View>

          {/* Open Library Button */}
          <Pressable
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={onOpenLibsoir}
          >
            <Text style={styles.primaryButtonText}>
              Open Libsoir
            </Text>

            <ArrowRight size={20} color={colors.white} />
          </Pressable>

          {/* Import Book Button */}
          <Pressable
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed ]}
            onPress={onImportBook}
          >
            <FileUp size={19} color={colors.primary} />
            <Text style={styles.secondaryButtonText}>
              Import Your First Book
            </Text>
          </Pressable>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Reusable feature item
interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}



export default OnboardingScreen;

// Styles
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollContent: {
    flexGrow: 1,
  },

  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing["3xl"],
    paddingBottom: spacing["3xl"],
    alignItems: "center",
  },

  logoContainer: {
    width: 74,
    height: 74,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.lg,
    marginTop:spacing.lg
  },

  logo: {
    width: 58,
    height: 58,
  },

  intro: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },

  appName: {
    ...typography.headlineLarge,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    
  },

  description: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    textAlign: "center",
  },

  featuresCard: {
    width: "100%",
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    padding: spacing.lg,
    gap: spacing.xl,
    marginBottom: spacing.xl,
    marginTop:spacing.xs
  },

  featureItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.md,
  },

  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    borderColor:colors.border,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  featureText: {
    flex: 1,
    gap: spacing.xs,
  },

  featureTitle: {
    ...typography.bodyMediumEmphasis,
    color: colors.textPrimary,
  },

  featureDescription: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },

  primaryButton: {
    width: "100%",
    minHeight: 48,
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },

  primaryButtonText: {
    ...typography.labelLarge,
    color: colors.white,
  },

  secondaryButton: {
    width: "100%",
    minHeight: 48,
    backgroundColor: colors.primarySelected,
    borderRadius: radius.button,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
  },

  secondaryButtonText: {
    ...typography.labelLarge,
    color: colors.primary,
  },

  buttonPressed: {
    opacity: 0.75,
  },
});
