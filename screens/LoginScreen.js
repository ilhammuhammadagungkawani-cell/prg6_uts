import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if(username === 'narnia' && password === '12345'){
      await AsyncStorage.setItem('isLoggedIn', 'true');
      navigation.replace('Dashboard');
    } else {
      Alert.alert('Login gagal', 'Username atau password salah');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Farm Apps_029</Text>
      <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input}/>
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry/>
      <Button title="Login" onPress={handleLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', padding:20 },
  title:{ fontSize:24, fontWeight:'bold', marginBottom:20, textAlign:'center' },
  input:{ borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:15, borderRadius:5 },
});