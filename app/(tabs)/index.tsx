import { useRouter } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

export default function HomePage() {
  const router = useRouter();
  return (
    <View>
      <Text>Danh sách sản phẩm</Text>
    </View>
  );
}
