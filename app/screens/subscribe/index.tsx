import { PrimaryButton } from "@/app/components/PrimaryButton/index.component";
import { PrimaryInput } from "@/app/components/PrimaryInput/index.component";
import { router } from "expo-router";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import * as Animatable from "react-native-animatable";
import { SafeAreaView } from "react-native-safe-area-context";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { Ionicons } from "@expo/vector-icons";
import React from "react";

export default function Index() {
  const backgroundImage = require("@/assets/images/background-tela-cadastro.webp");

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔹 Imagem de fundo */}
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
            <Text style={styles.title}>CADASTRE-SE</Text>
            <Text style={styles.subtitle}>E venha se aventurar conosco.</Text>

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

            <Text style={styles.hintText}>Confirmação de senha</Text>
            <PrimaryInput
              placeholder="Confirme sua senha..."
              secureTextEntry={true}
            />

            <Pressable onPress={() => router.push("/screens/login")}>
              <Text style={styles.complementLoginText}>
                Já possui conta?{" "}
                <Text style={styles.textColorRouter}>Faça o Login</Text>
              </Text>
            </Pressable>
          </Animatable.View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* 🔹 Rodapé fixo */}
      <Animatable.View
        animation="fadeInUp"
        duration={800}
        style={styles.footer}
      >
        <Text style={styles.complementLoginText}>
          Ao cadastrar, você concorda com nossos{" "}
          <Text style={styles.textColorRouter}>Termos de Uso</Text> e{" "}
          <Text style={styles.textColorRouter}>Política de Privacidade</Text>
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.navigate("/screens/login")}
        >
          <Text style={styles.buttonText}>Continue</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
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
  complementLoginText: {
    textAlign: "center",
    margin: 15,
    color: "#111",
  },
  footer: {
    paddingHorizontal: 24,
    marginBottom: "10%", // Ajustado para ficar proporcional
    zIndex: 2,
  },
  footerText: {
    justifyContent: "flex-end",
  },
  textColorRouter: {
    color: "#0409ffff",
  },
  button: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1E5067",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
});
