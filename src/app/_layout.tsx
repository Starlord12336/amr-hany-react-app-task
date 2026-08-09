import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Community",
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="post/[id]"
        options={{
          title: "Post",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
