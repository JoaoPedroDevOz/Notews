import { IPrimaryButton } from "@/shared/models/interfaces/primaryButton.interface";
import { Pressable, StyleSheet, Text } from "react-native";

export const PrimaryButton = ({
  title = "",
  onPress = () => {},
  icon,
  outline = false,
  style,
}: IPrimaryButton) => {
  return (
    <Pressable
      style={[styles.button, outline && styles.outlineButton, style]}
      onPress={onPress}
    >
      {icon}
      <Text style={[styles.buttonText, outline && styles.outlineButtonText]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#1B4965",
    padding: 8,
    borderRadius: 10,
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#B872FF",
  },
  buttonText: {
    textAlign: "center",
    color: "#ffffffff",
    fontSize: 18,
  },
  outlineButtonText: {
    color: "#B872FF",
  },
});
