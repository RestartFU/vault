import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

// Load BIP39 words
const bip39Words: string[] = require("../assets/bip39-english.json");

export default function MnemonicImportModal({
  visible,
  onClose,
  onImport,
}: any) {
  const [mnemonic, setMnemonic] = useState(Array(24).fill(""));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleWordChange = (text: string, index: number) => {
    let newMnemonic = [...mnemonic];
    newMnemonic[index] = text.toLowerCase();
    setMnemonic(newMnemonic);

    if (text.length > 0) {
      const filtered = bip39Words
        .filter((w) => w.startsWith(text.toLowerCase()))
        .slice(0, 5);
      setSuggestions(filtered);
      setActiveIndex(index);
    } else {
      setSuggestions([]);
      setActiveIndex(null);
    }
  };

  const applySuggestion = (word: string) => {
    if (activeIndex !== null) {
      let newMnemonic = [...mnemonic];
      newMnemonic[activeIndex] = word;
      setMnemonic(newMnemonic);
      setSuggestions([]);
      setActiveIndex(null);
    }
  };

  const handleImport = () => {
    onImport?.(mnemonic);
    onClose();
    setMnemonic(Array(24).fill(""));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Import 24-word Recovery Phrase</Text>

          {/* Words Grid */}
          <View style={styles.wordsGrid}>
            {mnemonic.map((word, i) => (
              <View key={i} style={styles.wordBox}>
                <Text style={styles.wordIndex}>{i + 1}</Text>
                <TextInput
                  style={styles.wordInput}
                  value={word}
                  onChangeText={(t) => handleWordChange(t, i)}
                  placeholder={String(i + 1)}
                  placeholderTextColor="#666"
                />
              </View>
            ))}
          </View>

          {/* Suggestions */}
          {suggestions.length > 0 && (
            <FlatList
              style={styles.suggestionsBox}
              data={suggestions}
              keyExtractor={(item) => item}
              horizontal
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => applySuggestion(item)}
                  style={styles.suggestion}
                >
                  <Text style={styles.suggestionText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          )}

          {/* Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#333" }]}
              onPress={onClose}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, { backgroundColor: "#06b6d4" }]}
              onPress={handleImport}
            >
              <Text style={styles.buttonText}>Import</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  container: {
    width: "100%",
    backgroundColor: "#1e1e1e",
    borderRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "white",
    textAlign: "center",
    marginBottom: 12,
  },
  wordsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 6,
  },
  wordBox: {
    width: "23%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#2a2a2a",
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
    marginBottom: 6,
  },
  wordIndex: {
    color: "#38bdf8",
    fontSize: 12,
    marginRight: 4,
  },
  wordInput: {
    flex: 1,
    color: "white",
    fontSize: 14,
    paddingVertical: 2,
  },
  suggestionsBox: {
    backgroundColor: "#1e293b",
    borderRadius: 8,
    marginTop: 8,
    padding: 4,
    maxHeight: 40,
  },
  suggestion: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 4,
    backgroundColor: "#334155",
    borderRadius: 6,
  },
  suggestionText: {
    color: "white",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 12,
    gap: 10,
  },
  button: {
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});
