import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList } from 'react-native';
import axios from 'axios';

export default function SapiScreen() {
  const [data, setData] = useState([]);
  const [kandang, setKandang] = useState('');
  const [berat, setBerat] = useState('');
  const [harga, setHarga] = useState('');

  const API_URL = 'http://8080/api/hewan';

  const fetchData = async () => {
    try {
      const res = await axios.get(API_URL);
      setData(res.data.filter(item => item.jenis === 'Sapi'));
    } catch (err) { console.log(err); }
  };

  const handleAdd = async () => {
    try {
      await axios.post(API_URL, { jenis:'Sapi', kandang, berat, harga });
      fetchData();
      setKandang(''); setBerat(''); setHarga('');
    } catch (err) { console.log(err); }
  };

  useEffect(()=>{ fetchData(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sapi</Text>
      <TextInput placeholder="Kandang" value={kandang} onChangeText={setKandang} style={styles.input}/>
      <TextInput placeholder="Berat" value={berat} onChangeText={setBerat} style={styles.input}/>
      <TextInput placeholder="Harga" value={harga} onChangeText={setHarga} style={styles.input}/>
      <Button title="Add Data" onPress={handleAdd} />
      <FlatList
        data={data}
        keyExtractor={item=>item.id.toString()}
        renderItem={({item})=><Text>{item.jenis} - {item.kandang} - {item.berat}kg - Rp{item.harga}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  title:{ fontSize:24, fontWeight:'bold', marginBottom:20 },
  input:{ borderWidth:1, borderColor:'#ccc', padding:10, marginBottom:10, borderRadius:5 },
});