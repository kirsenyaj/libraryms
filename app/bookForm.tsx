import React, { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function BookFormScreen() {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [genre, setGenre] = useState('');
  const router = useRouter();

  const handleSubmit = () => {
    if (!title || !author || !isbn || !publishedDate || !genre) {
      Alert.alert('Missing fields', 'Please fill all required fields.');
      return;
    }
    router.push({
      pathname: '/confirmation',
      params: { title, author, isbn, publishedDate, genre, dateAdded: new Date().toISOString() }
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Enter title" />

      <Text style={styles.label}>Author</Text>
      <TextInput style={styles.input} value={author} onChangeText={setAuthor} placeholder="Enter author" />

      <Text style={styles.label}>ISBN</Text>
      <TextInput style={styles.input} value={isbn} onChangeText={setIsbn} keyboardType="number-pad" placeholder="Enter ISBN" />

      <Text style={styles.label}>Published Date</Text>
      <TextInput style={styles.input} value={publishedDate} onChangeText={setPublishedDate} placeholder="YYYY-MM-DD" />

      <Text style={styles.label}>Genre</Text>
      <TextInput style={styles.input} value={genre} onChangeText={setGenre} placeholder="Enter genre" />

      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  label: { fontWeight: 'bold' },
  input: { borderWidth: 1, borderRadius: 5, padding: 8, marginBottom: 10 }
});
