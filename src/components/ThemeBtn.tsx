import { Text, Pressable } from 'react-native'
import React from 'react'
import { Href, useRouter } from 'expo-router';

type Btn ={
    text: string;
    route: Href;
}

export default function ThemeBtn({text, route}:Btn) {
    const router = useRouter()
  return (
   <Pressable className="bg-[#FFA451] mt-1 w-[80%] h-12 rounded-md 
          justify-center" onPress={() => router.push(route)}>
            <Text className="text-white text-center items-center text-xl font-jost-medium">{text}</Text>
          </Pressable>
  )
}