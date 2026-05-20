import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Button title="Sapi" onPress={()=>navigation.navigate('Sapi')} />
      <Button title="Domba" onPress={()=>navigation.navigate('Domba')} />
      <Button title="Kambing" onPress={()=>navigation.navigate('Kambing')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  title:{ fontSize:24, fontWeight:'bold', marginBottom:20, textAlign:'center' },
});