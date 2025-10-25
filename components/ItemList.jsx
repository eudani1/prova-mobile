import React from "react";
import { FlatList, StyleSheet, View, Text } from "react-native";
import ListItem from "./ListItem";

/**
 * Componente que renderiza uma lista de itens.
 */
export default function ItemList({ items, onEdit, onDelete }) {
  if (!items || items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text>Nenhum item cadastrado.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <ListItem item={item} onEdit={() => onEdit(item)} onDelete={() => onDelete(item)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  empty: {
    padding: 20,
    alignItems: "center",
  },
});
