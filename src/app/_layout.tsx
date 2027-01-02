import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";
import { useFonts } from "expo-font";
import {
  Jost_400Regular,
  Jost_500Medium,
  Jost_600SemiBold,
  Jost_700Bold,
} from "@expo-google-fonts/jost";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
  JostRegular: Jost_400Regular,
  JostMedium: Jost_500Medium,
  JostSemiBold: Jost_600SemiBold,
  JostBold: Jost_700Bold,
});

if (!fontsLoaded) return null;
  return <Stack>
    <StackScreen name="index" options={{headerShown: false}}/>
    <StackScreen name="firstConfirmation" options={{headerShown: false}}/>
    <StackScreen name="secondConfirmation" options={{headerShown: false}}/>
    <StackScreen name="home" options={{headerShown: false}}/>
    <StackScreen name="product" options={{headerShown: false}}/>
  </Stack>;
}
