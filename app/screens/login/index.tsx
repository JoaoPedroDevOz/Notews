import { EmailInput } from "@/app/components/EmailInput/index.component";
import { PasswordInput } from "@/app/components/PasswordInput/index.component";
import { PrimaryButton } from "@/app/components/PrimaryButton/index.component";
import { IconFaceBook, IconGoogle } from "@/assets/icons/index.asset";
import { router } from "expo-router";
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

export default function Index() {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Text>Log In</Text>
          <View style={styles.innerInputs}>
            <EmailInput></EmailInput>
            <PasswordInput placeholder="Digite sua senha"></PasswordInput>
            <Pressable>
              <Text style={styles.textPassword}>Esqueci minha senha</Text>
            </Pressable>
          </View>

          <View style={styles.innerGroup}>
            <PrimaryButton title="ENTRAR"></PrimaryButton>

            <Text style={styles.text}>Ou faça o login com:</Text>

            <View style={styles.innerButtons}>
              <PrimaryButton icon={<IconGoogle />} style={{ flex: 1 }} />
              <PrimaryButton icon={<IconFaceBook />} style={{ flex: 1 }} />
            </View>

            <Pressable onPress={() => router.push("/screens/subscribe")}>
              <Text style={styles.text}>
                Ainda não tem conta?{" "}
                <Text style={styles.textOutline}>Registre-se</Text>
              </Text>
            </Pressable>
          </View>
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
    marginBottom: 20
  },
  innerInputs: {
    gap: 20,
  },
  textPassword: {
    textAlign: "right",
  },
  innerGroup: {
    gap: 20,
    marginTop: 20,
  },
  innerButtons: {
    display: "flex",
    flexDirection: "row",
    gap: 5,
  },
  text: {
    textAlign: "center",
  },
  textOutline: {
    color: "#0409ffff",
  },
});
