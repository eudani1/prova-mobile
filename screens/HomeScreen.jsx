// HomeScreen.jsx
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ItemList from "../components/ItemList";
import { getItems, createItem, updateItem, deleteItem } from "../services/api";

/**
 * Componente principal que exibe a lista de itens e permite operações de CRUD.
 */
export default function HomeScreen({ navigation }) {
  const [token, setToken] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const init = async () => {
      const tk = await AsyncStorage.getItem("@app_token");
      if (!tk) {
        navigation.reset({ index: 0, routes: [{ name: "Login" }] });
        return;
      }
      setToken(tk);
      await loadItems(tk);
    };
    init();
  }, []);

  const loadItems = async (tk) => {
    try {
      setLoading(true);
      const data = await getItems(tk);
      setItems(Array.isArray(data) ? data : data.items ?? []);
    } catch (err) {
      console.error("getItems error:", err);
      Alert.alert("Erro", "Não foi possível carregar os itens.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddOrUpdate = async () => {
    if (!title) {
      Alert.alert("Validação", "Preencha o título do item.");
      return;
    }
    try {
      setLoading(true);
      if (editingId) {
        await updateItem(editingId, { title, description }, token);
        setEditingId(null);
      } else {
        await createItem({ title, description }, token);
      }
      setTitle("");
      setDescription("");
      await loadItems(token);
    } catch (err) {
      console.error("save error:", err);
      Alert.alert("Erro", "Não foi possível salvar o item.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id ?? item._id);
    setTitle(item.title ?? item.name ?? "");
    setDescription(item.description ?? "");
  };

  const handleDelete = async (item) => {
    Alert.alert("Confirmar", "Deseja excluir este item?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            setLoading(true);
            await deleteItem(item.id ?? item._id, token);
            await loadItems(token);
          } catch (err) {
            console.error("delete error:", err);
            Alert.alert("Erro", "Não foi possível excluir o item.");
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("@app_token");
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Meus Itens</Text>
      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
        <Text style={styles.buttonText}>Sair</Text>
      </TouchableOpacity>

      <View style={styles.form}>
        <TextInput placeholder="Título" value={title} onChangeText={setTitle} style={styles.input} />
        <TextInput placeholder="Descrição" value={description} onChangeText={setDescription} style={styles.input} />
        <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleAddOrUpdate} disabled={loading}>
          {loading ? <ActivityIndicator /> : <Text style={styles.buttonText}>{editingId ? "Atualizar" : "Adicionar"}</Text>}
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator style={{ marginTop: 10 }} />}

      <ItemList items={items} onEdit={handleEdit} onDelete={handleDelete} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 60 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  form: { marginVertical: 10 },
  input: { borderWidth: 1, borderColor: "#DDD", padding: 10, borderRadius: 8, marginBottom: 8 },
  button: { paddingVertical: 12, borderRadius: 8, alignItems: "center", marginBottom: 10 },
  saveButton: { backgroundColor: "#4CAF50" },
  logoutButton: { backgroundColor: "#B00020", alignSelf: "flex-end", paddingHorizontal: 12, marginBottom: 12 },
  buttonText: { color: "#FFF", fontWeight: "bold" },
});
