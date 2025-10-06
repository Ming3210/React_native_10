import { useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function ProductList() {
  const router = useRouter();
  return (
    <View>
      <Text>ProductList</Text>
      <TouchableOpacity
        className="p-2 bg-slate-400 text-white m-2"
        onPress={() => router.push(`./product/${1}`)}
      >
        <Text>Laptop AZ A1</Text>
      </TouchableOpacity>
      <TouchableOpacity
        className="p-2 bg-slate-400 text-white m-2"
        onPress={() => router.push(`./product/${2}`)}
      >
        <Text>Laptop AZ A1</Text>
      </TouchableOpacity>
      <TouchableOpacity
        className="p-2 bg-slate-400 text-white m-2"
        onPress={() => router.push(`./product/${3}`)}
      >
        <Text>Laptop AZ A1</Text>
      </TouchableOpacity>
      {/* <Button onPress={() => router.push(`./product/${1}`)} title="Chi tiết" /> */}
    </View>
  );
}
