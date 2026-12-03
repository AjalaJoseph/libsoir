import { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../theme";
interface SafeProps {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}

const Safe = ({ children, style }: SafeProps) => {
  return (
    <SafeAreaView   style={[{ flex: 1, backgroundColor:colors.background }, style]}>
      {children}
    </SafeAreaView>
  );
}

export default Safe;