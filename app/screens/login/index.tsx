import { PrimaryButton } from "@/app/components/PrimaryButton/index.component";
import { PrimaryInput } from "@/app/components/PrimaryInput/index.component";
import { IconFaceBook, IconGoogle } from "@/assets/icons/index.asset";
import { router } from "expo-router";
import React from "react";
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
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const backgroundImage = require("@/assets/images/background-tela-login.webp");

  return (
    <SafeAreaView style={styles.container}>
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
            <Text style={styles.subtitle}>
              Entre para criar suas histórias.
            </Text>

            <Text style={styles.hintText}>Email</Text>
            <PrimaryInput
              placeholder="Digite seu email..."
              keyboardType="email-address"
            />

            <Text style={styles.hintText}>Senha</Text>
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

      <Animatable.View
        animation="fadeInUp"
        duration={800}
        style={styles.footer}
      >
        <Text style={styles.complementLoginText}>Ou faça o login com:</Text>

        <View style={styles.buttonsContent}>
          <PrimaryButton icon={<IconGoogle />} style={styles.button} />
          <PrimaryButton icon={<IconFaceBook />} style={styles.button} />
        </View>

        <View style={styles.footerText}>
          <Pressable onPress={() => router.push("/screens/subscribe")}>
            <Text style={styles.complementLoginText}>
              Ainda não tem conta?{" "}
              <Text style={styles.textColorRouter}>Registre-se</Text>
            </Text>
          </Pressable>
        </View>
      </Animatable.View>
    </SafeAreaView>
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
  },
  formContent: {
    paddingHorizontal: 24,
    marginBottom: 10,
    gap: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#11111191",
    marginBottom: 5,
    textAlign: "center",
  },
  hintText: {
    color: "#111",
  },
  forgotPasswordText: {
    textAlign: "right",
    marginBottom: 15,
    color: "#ff8080ff",
  },
  footer: {
    paddingHorizontal: 24,
    marginBottom: "25%",
    zIndex: 2,
  },
  footerText: {
    justifyContent: "flex-end",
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
