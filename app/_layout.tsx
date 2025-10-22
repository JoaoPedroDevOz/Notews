import React from "react";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack } from "expo-router";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
            gestureDirection: 'horizontal'
          }}
        />
        <Stack.Screen
          name="screens/login/index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="screens/subscribe/index"
          options={{
            headerShown: false
            // headerLeft: () => {
            //   return (
            //     <Ionicons
            //       name="arrow-back"
            //       size={24}
            //       color="#ff0a0aff"
            //       style={{ marginLeft: 16 }}
            //       onPress={() => router.back()}
            //     />
            //   );
            // },
          }}
        />
      </Stack>
    </GestureHandlerRootView>
  );
}
