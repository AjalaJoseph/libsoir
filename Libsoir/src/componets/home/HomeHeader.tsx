import React from "react"
import { colors, spacing, typography, radius, layout } from "../../theme"
import { View, Text, Image, StyleSheet, Pressable } from "react-native"
import { Plus } from "lucide-react-native"
const HomeHeader = () =>{
const logoImage = require('../../../assets/images/Libsoir_Logo-removebg-preview.png');
    return (
        <View style={styles.container}>
                <Image source={logoImage} style={styles.logo} resizeMode="contain"/>
                <Pressable
            onPress={() => console.log("Trigger file import")}
             style={({ pressed }) => [
            styles.importPill,
            pressed && {
            backgroundColor: colors.primarySelected,
            },
        ]}
        >
        <Plus size={18} color={colors.primary} strokeWidth={2.5}/>
        <Text style={styles.importPillText}> Import</Text>
        </Pressable>
        </View>
    )
}

export default HomeHeader

const styles = StyleSheet.create({
    container: {
    backgroundColor: colors.surface,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.sm,
    paddingHorizontal:layout.screenMargin
  },

  logo: {
    width: 110,
    height: 45,
  },
  importPill: {
  flexDirection: "row",
  alignItems: "center",
  gap: 4,
  backgroundColor: colors.primarySoft,
  paddingHorizontal: spacing.md,
  paddingVertical: 6,
  borderRadius: radius.full,
},

importPillText: {
  ...typography.labelSmall,
  color: colors.primaryPressed,
},
})