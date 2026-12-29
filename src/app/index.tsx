import { Text, View, StyleSheet, Image, Pressable } from "react-native";
import "../../global.css"
import { useRouter } from "expo-router";


export default function Index() {
  const router = useRouter()
  return (
    <View className="flex-1 justify-center items-center bg-[#FFFFFF]">
      
      <Image className="w-28 h-40"
          source={require('../../assets/images/Group 58.png')}
          />
          <Pressable className="bg-[#FFA451] mt-1 w-40 h-10 rounded-tl-2xl rounded-br-2xl 
          justify-center" onPress={() => router.push("./firstConfirmation")}>
            <Text className="text-white text-center items-center text-2xl">Fruit Hub</Text>
          </Pressable>
    </View>
  );
}

