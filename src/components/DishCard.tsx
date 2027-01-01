import { View, Text, Image, ImageSourcePropType, TouchableOpacity } from 'react-native'
import React from 'react'
import { Href, Link } from 'expo-router';

type Card ={
    text: string;
    price: string;
    imageUrl: ImageSourcePropType;
    route: Href;
    className?: string;
}

export default function DishCard({text,price,imageUrl,route,className}:Card) {
  return (
    <Link href={route} asChild>
    <TouchableOpacity className={`w-40 h-48 flex justify-center items-center rounded-2xl relative ${className ?? ""}`}
    style={{
    boxShadow: "0px 30px 60px 0px rgba(32, 32, 32, 0.05)"
  }}
  activeOpacity={1}
    >
        <Image className='absolute top-3 right-3' source={require("../../assets/images/Vector (5).png")} />
        <Image source={imageUrl} />
       <View>
        <Text className='text-[#27214D] font-jost-medium py-2'>{text}</Text>
        <View className='flex flex-row items-center relative'>
        <Image source={require("../../assets/images/Group.png")} />
        <Text className='text-[#F08626]'>{price}</Text>
        <View className='flex w-6 h-6 bg-[#FFF2E7] rounded-full justify-center items-center
         absolute right-0'>
            {/* <Text className='text-[#FFA451] text-2xl '>+</Text> */}
            <Image source={require("../../assets/images/Vector (4).png")} />
        </View>
        </View>
        </View>
    </TouchableOpacity>
    </Link>
  )
}