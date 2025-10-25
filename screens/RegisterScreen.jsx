// RegisterScreen.jsx
import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { register } from "../services/api";

/**
 * Tela de Registro do aplicativo.
 */
export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Erro", "Preencha nome, email e senha.");
      return;
    }
    try {
      setLoading(true);
      const data = await register(name, email, password); // espera token ou usuário
      const token = data.token ?? data.accessToken ?? null;
      if (token) {
        await AsyncStorage.setItem("@app_token", token);
      }
      // navegar para Home (se token presente) ou para Login
      navigation.reset({
        index: 0,
        routes: [{ name: token ? "Home" : "Login" }],
      });
    } catch (err) {
      console.error("Register error:", err);
      Alert.alert("Erro de registro", err.response?.data?.message ?? err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrar</Text>
      <TextInput placeholder="Nome de usuário" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Senha" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />

      <TouchableOpacity style={[styles.button, styles.registerButton]} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator /> : <Text style={styles.buttonText}>Registrar</Text>}
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.loginButton]} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.buttonText}>Já tem uma conta? Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#DDD", padding: 12, borderRadius: 8, marginBottom: 12 },
  button: { paddingVertical: 15, borderRadius: 8, alignItems: "center", marginBottom: 10 },
  registerButton: { backgroundColor: "#rgb(76,175,80)" },
  loginButton: { backgroundColor: "rgb(33,150,243)" },
  buttonText: { color: "#FFF", fontSize: 16, fontWeight: "bold" },
});
