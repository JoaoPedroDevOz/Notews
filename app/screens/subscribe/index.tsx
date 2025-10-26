import { PrimaryButton } from "@/app/components/PrimaryButton/index.component";
import { PrimaryInput } from "@/app/components/PrimaryInput/index.component";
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
            <PrimaryInput placeholder="Digite seu nome completo" ></PrimaryInput>
            <PrimaryInput placeholder="Digite seu apelido"></PrimaryInput>
            <PrimaryInput placeholder="Digite sua data de nascimento"></PrimaryInput>
            <PrimaryInput placeholder="Digite seu email" keyboardType="email-address"></PrimaryInput>
            <PrimaryInput placeholder="Digite sua senha" secureTextEntry={true}></PrimaryInput>
            <PrimaryInput placeholder="Confirme sua senha" secureTextEntry={true}></PrimaryInput>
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
