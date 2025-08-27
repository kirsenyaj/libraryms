import React from 'react';
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
  const { title, author, isbn, publishedDate, genre, dateAdded } = route.params || {};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Submission Successful 🎉</Text>
      <View style={styles.card}>
        <Text>Title: {title}</Text>
        <Text>Author: {author}</Text>
        <Text>ISBN: {isbn}</Text>
        <Text>Published Date: {publishedDate}</Text>
        <Text>Genre: {genre}</Text>
        <Text>Date Added: {dateAdded}</Text>
      </View>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  heading: { fontSize: 18, fontWeight: 'bold' },
  card: { borderWidth: 1, borderRadius: 8, padding: 12 }
});
