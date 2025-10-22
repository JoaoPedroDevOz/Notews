import React, { useState } from "react";
import { TextInput, StyleSheet, View } from "react-native";

export const EmailInput = () => {
  const [email, setEmail] = useState("");

  return (
    <TextInput
      style={styles.input}
      placeholder="Digite seu email"
      keyboardType="email-address"
      autoCapitalize="none"
      autoCorrect={false}
      value={email}
      onChangeText={setEmail}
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
