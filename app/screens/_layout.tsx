import { Stack } from 'expo-router';

export default function ScreensLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="home-screen" />
      <Stack.Screen name="notification-screen" />
      <Stack.Screen name="detail-screen" />
    </Stack>
  );
}
