import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, FlatList } from 'react-native';
import axios from 'axios';

export default function DetailScreen() {
  const [data, setData] = useState([]);
  const API_URL = 'http://8080/api/hewan';

  const fetchData = async () => {
    try { const res = await axios.get(API_URL); setData(res.data); } 
    catch(err){ console.log(err); }
  };

  const handleDelete = async (id) => {
    try { await axios.delete(`${API_URL}/${id}`); fetchData(); } 
    catch(err){ console.log(err); }
  };

  useEffect(()=>{ fetchData(); }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detail Semua Hewan</Text>
      <FlatList
        data={data}
        keyExtractor={item=>item.id.toString()}
        renderItem={({item})=>(
          <View style={styles.item}>
            <Text>{item.jenis} - {item.kandang} - {item.berat}kg - Rp{item.harga}</Text>
            <Button title="Delete" color="red" onPress={()=>handleDelete(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:20 },
  title:{ fontSize:24, fontWeight:'bold', marginBottom:20 },
  item:{ marginBottom:15, borderBottomWidth:1, borderColor:'#ccc', paddingBottom:10 },
});