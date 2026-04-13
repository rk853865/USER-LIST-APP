import { TextInput, StyleSheet } from "react-native";

export default function SearchBar({ value, onChange }) {
  return (
    <TextInput
      placeholder="Search by name or email..."
      value={value}
      onChangeText={onChange}
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
});