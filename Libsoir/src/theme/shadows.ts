
import { Platform, ViewStyle } from "react-native";
export const shadows = {
  small: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#172033",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.04,
      shadowRadius: 8,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),

  medium: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#172033",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 16,
    },
    android: {
      elevation: 4,
    },
    default: {},
  }),

  large: Platform.select<ViewStyle>({
    ios: {
      shadowColor: "#172033",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.16,
      shadowRadius: 32,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
} as const;
