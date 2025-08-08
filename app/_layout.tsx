import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/useColorScheme';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    DMSans_400Regular: {
      uri: 'https://github.com/google/fonts/raw/main/ofl/dmsans/DMSans-Regular.ttf',
    },
    DMSans_500Medium: {
      uri: 'https://github.com/google/fonts/raw/main/ofl/dmsans/DMSans-Medium.ttf',
    },
    DMSans_700Bold: {
      uri: 'https://github.com/google/fonts/raw/main/ofl/dmsans/DMSans-Bold.ttf',
    },
  });

  // Do not block rendering while fonts load to avoid black screen.

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="conversation" options={{ headerShown: false }} />
        <Stack.Screen name="select-question" options={{ headerShown: false }} />
        <Stack.Screen name="analysis-loading" options={{ headerShown: false }} />
        <Stack.Screen name="analysis-results" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
