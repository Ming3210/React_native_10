import { useLocalSearchParams, useNavigation } from 'expo-router';
import React from 'react';
import { Button, Text, View } from 'react-native';

export default function Layout() {
  const router = useLocalSearchParams();
  const navigate = useNavigation();
  console.log(router);
  return (
    <View>
      <Text>Sản phẩm có id: {router.id}</Text>
      <Button title="Back" onPress={() => navigate.goBack()}></Button>
    </View>
  );
}
