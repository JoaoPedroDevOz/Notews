import { ViewStyle } from "react-native";

export interface IPrimaryButton {
  title?: string;
  onPress?: any;
  icon?: React.JSX.Element;
  outline?: boolean;
  style?: ViewStyle;
}
