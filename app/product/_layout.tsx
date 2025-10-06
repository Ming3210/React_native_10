import { Stack } from 'expo-router';
import React from 'react';

export default function ProductLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleStyle: { color: 'blue', fontWeight: 'bold' },
        headerShown: false,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Product List' }} />
      <Stack.Screen name="[id]" options={{ title: 'Product Details' }} />
    </Stack>
  );
}
