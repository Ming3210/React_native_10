import { Link } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  return (
    <SafeAreaView>
      <Text>HomePage</Text>
      <View className="w-1/2 h-[40px] bg-blue-400 rounded-lg p-2 ">
        <Link href={'/detail-screen'} className="text-white">
          Go to Details
        </Link>
      </View>
    </SafeAreaView>
  );
}
