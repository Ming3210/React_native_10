import { useNavigation } from 'expo-router';
import React from 'react';
import { Button, View } from 'react-native';

export default function DetailScreen() {
  const navigation = useNavigation();

  return (
    <View>
      <Button title="Go back" onPress={() => navigation.goBack()}></Button>
    </View>
  );
}
