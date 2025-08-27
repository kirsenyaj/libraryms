import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ConfirmationScreen() {
  const { title, author, isbn, publishedDate, genre, dateAdded } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Submission Successful 🎉</Text>
      <Text>Title: {title}</Text>
      <Text>Author: {author}</Text>
      <Text>ISBN: {isbn}</Text>
      <Text>Published Date: {publishedDate}</Text>
      <Text>Genre: {genre}</Text>
      <Text>Date Added: {dateAdded}</Text>

      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 10 },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 20 }
});
