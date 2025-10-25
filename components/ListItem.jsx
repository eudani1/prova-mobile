import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

/**
 * Exibe um item individual com ações de editar e excluir.
 */
export default function ListItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.title}>{item.title ?? item.name ?? "Sem título"}</Text>
        {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
      </View>
      <View style={styles.actions}>
        <TouchableOpacity onPress={onEdit} style={styles.editButton}>
          <Text style={styles.buttonText}>Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", padding: 10, alignItems: "center", justifyContent: "space-between" },
  info: { flex: 1, paddingRight: 10 },
  title: { fontWeight: "bold", fontSize: 16 },
  desc: { fontSize: 12, color: "#666" },
  actions: { flexDirection: "row" },
  editButton: { backgroundColor: "#4CAF50", paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5, marginRight: 8 },
  deleteButton: { backgroundColor: "#F44336", paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5 },
  buttonText: { color: "#FFF", fontSize: 14 },
});
