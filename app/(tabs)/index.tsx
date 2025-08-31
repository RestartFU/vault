import React, { useState } from "react";
import {
  FlatList,
  TextInput,
  TouchableOpacity,
  View,
  StyleSheet,
  Modal,
  Pressable,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { ThemedView } from "@/components/ThemedView";
import { ThemedText } from "@/components/ThemedText";
import MnemonicImportModal from "@/components/MnemonicImportModal";

const secrets = [
  { id: "1", name: "Airgapped Wallet", icons: ["₿", "Ξ", "⚡️", "🔐"] },
  { id: "2", name: "Experiment", icons: ["🧪", "🔬"] },
];

export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [importModalVisible, setImportModalVisible] = useState(false);
  const [searchText, setSearchText] = useState("");

  const filteredSecrets = secrets.filter((s) =>
    s.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <ThemedView style={styles.container}>
      {/* Title */}
      <ThemedText type="title" style={styles.title}>
        Secrets
      </ThemedText>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <MaterialIcons name="search" size={20} color="gray" />
        <TextInput
          placeholder="Search Secrets"
          placeholderTextColor="gray"
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Secrets List */}
      <FlatList
        data={filteredSecrets}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
              {item.name}
            </ThemedText>
            <View style={styles.iconRow}>
              {item.icons.map((icon, idx) => (
                <ThemedText key={idx} style={styles.icon}>
                  {icon}
                </ThemedText>
              ))}
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Add New Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setModalVisible(true)}
      >
        <MaterialIcons name="add" size={28} color="white" />
      </TouchableOpacity>

      {/* First Popup (Import or Generate) */}
      <Modal
        transparent
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setModalVisible(false);
                setImportModalVisible(true);
              }}
            >
              <MaterialIcons name="file-upload" size={22} color="white" />
              <ThemedText style={styles.modalText}>Import Secret</ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalOption}
              onPress={() => {
                setModalVisible(false);
                console.log("Generate Secret tapped");
              }}
            >
              <MaterialIcons name="bolt" size={22} color="white" />
              <ThemedText style={styles.modalText}>Generate Secret</ThemedText>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>

      {/* Mnemonic Import Modal */}
      <MnemonicImportModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    paddingHorizontal: 16,
    paddingTop: 48,
  },
  title: {
    marginBottom: 16,
    color: "white",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 16,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    color: "white",
  },
  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  cardTitle: {
    marginBottom: 8,
    color: "white",
    fontSize: 16,
  },
  iconRow: {
    flexDirection: "row",
  },
  icon: {
    fontSize: 20,
    marginRight: 8,
  },
  addButton: {
    marginTop: 16,
    marginBottom: 24,
    backgroundColor: "#06b6d4",
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: "center",
    shadowColor: "#06b6d4",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#1e1e1e",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  modalText: {
    color: "white",
    fontSize: 16,
    marginLeft: 12,
  },
});
