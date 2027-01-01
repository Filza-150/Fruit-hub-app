import { View, Text, Image } from 'react-native'
import React from 'react'
import { useLocalSearchParams } from "expo-router";

export default function product() {
  const { text, price, image } = useLocalSearchParams<{
    text: string;
    price: string;
    image: string;
  }>();
  console.log("Text:", text);
console.log("Price:", price);
console.log("Image:", image);
  return (
   <View className='flex-1 items-center bg-[#FFA451] relative'>
    <View className=' w-full items-center my-10'>
    {/* <Image source={require("../../assets/images/breakfast-quinoa-and-red-fruit-salad-134061-1-removebg-preview 2.png")} /> */}

    <Image
          source={Number(image)}
          className="w-64 h-64 object-cover"
          resizeMode="contain"
        />
    </View>
    <View className='flex w-full h-[60%] bg-[#fff] absolute bottom-0 rounded-t-3xl'>
       <Text className="text-[#27214D] font-jost-medium text-4xl">
          {text}
        </Text>

        <Text className="text-[#27214D] text-2xl mt-5 font-jost-medium">
          <Image source={require("../../assets/images/Group (1).png")} />
          {price}
        </Text>
    </View>
   </View>
  )
}
