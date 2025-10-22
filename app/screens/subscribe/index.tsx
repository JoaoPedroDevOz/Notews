import { EmailInput } from "@/app/components/EmailInput/index.component";
import { PasswordInput } from "@/app/components/PasswordInput/index.component";
import { PrimaryButton } from "@/app/components/PrimaryButton/index.component";
import { router } from "expo-router";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Index() {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text>Cadastro</Text>
          <View style={styles.innerInputs}>
            <EmailInput></EmailInput>
            <PasswordInput placeholder="Digite sua senha"></PasswordInput>
            <PasswordInput placeholder="Confirme sua senha"></PasswordInput>
          </View>

          <PrimaryButton title="CRIAR CONTA"></PrimaryButton>

          <Pressable onPress={() => router.push("/screens/login")}>
            <Text style={styles.text}>
              Já possui conta?{" "}
              <Text style={styles.textOutline}> Faça o Login</Text>
            </Text>
          </Pressable>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    gap: 20,
    justifyContent: "center",
    alignSelf: "center",
    flex: 1,
    width: "90%",
  },
  innerInputs: {
    gap: 20,
    marginBottom: 30,
  },
  text: {
    textAlign: "center",
  },
  textOutline: {
    color: "#0409ffff",
  },
});
