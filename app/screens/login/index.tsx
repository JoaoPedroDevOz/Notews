import { PrimaryButton } from "@/app/components/PrimaryButton/index.component";
import { PrimaryInput } from "@/app/components/PrimaryInput/index.component";
import { IconFaceBook, IconGoogle } from "@/assets/icons/index.asset";
import { router } from "expo-router";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";

export default function Index() {
  const backgroundImage = require("@/assets/images/background-tela-login.webp");

  return (
    <View style={styles.container}>
      <Image style={styles.image} source={backgroundImage} resizeMode="cover" />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <Animatable.View
            animation="fadeInUp"
            duration={800}
            style={styles.formContent}
          >
            <Text style={styles.title}>BEM-VINDO</Text>

            <Text>Email</Text>
            <PrimaryInput
              placeholder="Digite seu email..."
              keyboardType="email-address"
            />

            <Text>Senha</Text>
            <PrimaryInput
              placeholder="Digite sua senha..."
              secureTextEntry={true}
            />

            <Pressable>
              <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
            </Pressable>

            <PrimaryButton title="ENTRAR" />
          </Animatable.View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      <Animatable.View animation="fadeInUp" duration={1000} style={styles.footer}>
        <Text style={styles.complementLoginText}>Ou faça o login com:</Text>

        <View style={styles.buttonsContent}>
          <PrimaryButton icon={<IconGoogle />} style={styles.button} />
          <PrimaryButton icon={<IconFaceBook />} style={styles.button} />
        </View>

        <Pressable onPress={() => router.push("/screens/subscribe")}>
          <Text style={styles.complementLoginText}>
            Ainda não tem conta?{" "}
            <Text style={styles.textColorRouter}>Registre-se</Text>
          </Text>
        </Pressable>
      </Animatable.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: "100%",
    height: "100%",
  },
  keyboardView: {
    flex: 1,
    justifyContent: "flex-end",
    alignContent: "center",
  },
  formContent: {
    paddingHorizontal: 24,
    marginBottom: 15,
    gap: 10,
  },
  footer: {
    paddingHorizontal: 24,
    marginBottom: "35%",
    zIndex: 2,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
  },
  forgotPasswordText: {
    textAlign: "right",
    marginBottom: 15,
    color: "#ff8080ff",
  },
  complementLoginText: {
    textAlign: "center",
    margin: 15,
    color: "#111",
  },
  buttonsContent: {
    flexDirection: "row",
    gap: 5,
  },
  button: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#1B4965",
  },
  textColorRouter: {
    color: "#0409ffff",
  },
});
