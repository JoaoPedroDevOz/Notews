import { useState } from "react";
import { StyleSheet, TextInput } from "react-native";

export const PasswordInput = ({placeholder = ''}) => {
  const [password, setPassword] = useState("");

  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      value={password}
      onChangeText={setPassword}
      secureTextEntry={true}
    ></TextInput>
  );
};

const styles = StyleSheet.create({
  input: {
    padding: 8,
    borderColor: "gray",
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});
