import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function KambingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kambing</Text>
      <Button title="Detail" onPress={() => navigation.navigate('Detail')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
});