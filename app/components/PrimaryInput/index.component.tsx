import React, { useState } from "react";
import { TextInput, StyleSheet, KeyboardTypeOptions } from "react-native";

export type PrimaryInputType = {
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
};

export const PrimaryInput = ({
  placeholder,
  keyboardType,
  secureTextEntry = false,
}: PrimaryInputType) => {
  const [value, setValue] = useState("");

  return (
    <TextInput
      style={styles.input}
      placeholder={placeholder}
      keyboardType={keyboardType}
      autoCapitalize="none"
      autoCorrect={false}
      value={value}
      onChangeText={setValue}
      secureTextEntry={secureTextEntry}
    />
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
