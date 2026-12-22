import { ThemeProvider } from '@/hooks/useTheme';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { Text, View } from 'react-native';

// Without a Convex deployment URL the app cannot load todos; show setup
// instructions instead of crashing on startup.
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL;
const convex = convexUrl
  ? new ConvexReactClient(convexUrl, { unsavedChangesWarning: false })
  : null;

import { Stack } from "expo-router";

export default function RootLayout() {

  
  if (!convex) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontSize: 20, fontWeight: '600', marginBottom: 8 }}>Convex is not configured</Text>
        <Text>
          Run `npx convex dev` once, then put the deployment URL in .env as
          EXPO_PUBLIC_CONVEX_URL (see .env.example) and restart the app.
        </Text>
      </View>
    );
  }

  return (
    <ConvexProvider client={convex}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
        </Stack>
      </ThemeProvider>
    </ConvexProvider>
  );

}
