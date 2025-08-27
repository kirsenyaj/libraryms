import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, Alert, StyleSheet } from 'react-native';

export default function BookFormScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState(''); // YYYY-MM-DD
  const [genre, setGenre] = useState('');
  const [dateAdded, setDateAdded] = useState(new Date().toISOString()); // show something for parity

  const handleSubmit = () => {
    // simple “required” check; no backend call per instructions
    if (!title || !author || !isbn || !publishedDate || !genre) {
      Alert.alert('Missing fields', 'Please fill out all required fields.');
      return;
    }
    // pretend submit: navigate to confirmation with payload
    navigation.navigate('Confirmation', {
      title, author, isbn, publishedDate, genre, dateAdded
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title*</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="e.g., The Pragmatic Programmer" />

      <Text style={styles.label}>Author*</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} placeholder="e.g., Andrew Hunt, David Thomas" />

      <Text style={styles.label}>ISBN (10 or 13 digits)*</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} keyboardType="number-pad" placeholder="e.g., 9780135957059" />

      <Text style={styles.label}>Published Date (YYYY-MM-DD)*</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} placeholder="e.g., 1999-10-30" />

      <Text style={styles.label}>Genre*</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} placeholder="e.g., Software, Nonfiction" />

      <Text style={styles.label}>Date Added (auto)</Text>
      <TextInput style={styles.input} value={dateAdded} onChangeText={setDateAdded} editable={false} />

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  label: { fontWeight: 'bold' },
  input: { borderWidth: 1, borderRadius: 6, padding: 10 }
});
