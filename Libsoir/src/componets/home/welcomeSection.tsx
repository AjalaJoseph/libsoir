import React from "react";
import { colors, typography, layout, spacing, radius } from "../../theme";
import { View, Text, StyleSheet } from "react-native";
import { CalendarDays, Flame, Sun } from "lucide-react-native";
interface WelcomeComponentProps {
    readingStreak: number;
}
const WelcomeComponent =({readingStreak}:WelcomeComponentProps) =>{
    const currentHour =  new Date().getHours()
     let greeting ;
     if (currentHour < 12){
        greeting ="Good Morning"
     }else if(currentHour < 17){
        greeting ="Good Afternoon"
     }
     else{
        greeting = " Good evening"
     }

      const todaysDate = new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
    });

   return (
    <View style={styles.container}>
        <View>
     <View style={styles.dateContainer}>
        <Sun
          size={20}
          color={colors.textSecondary}
        />
        <Text style={styles.dateText}>{todaysDate}</Text>
      </View>

       <View >
          <Text style={styles.greeting}>
            {greeting}, Reader!
          </Text>

        
        </View>
          <View style={styles.streakContainer}>
            <View style={styles.activeDot} />

            <Text style={styles.streakText}>
              Day {readingStreak} reading streak active
            </Text>
          </View>
        </View>
  
        <View style={styles.streakIcon}>
          <Flame
            size={19}
            color={colors.primary}
            strokeWidth={2}
          />
        </View>
    </View>
  );
}

export default WelcomeComponent;

const styles = StyleSheet.create({
  container: {
    backgroundColor:colors.background,
    gap: spacing.xs,
    paddingVertical: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal:layout.screenMargin
  },

  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  dateText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },



  greeting: {
    ...typography.headlineMedium,
    color: colors.textPrimary,
    marginVertical:3
  },

  streakContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },

  activeDot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: colors.success,
  },

  streakText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    marginTop:2
  },

  streakIcon: {
    width: 45,
    height: 45,
    borderRadius: radius.full,
    backgroundColor: colors.primarySelected,
    alignItems: "center",
    justifyContent: "center",
  },
});