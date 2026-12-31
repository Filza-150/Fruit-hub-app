import { View, Text, Image } from 'react-native'
import React from 'react'

type Card ={
    text: string;
    price: string;
}

export default function DishCard({text,price}:Card) {
  return (
    <View className='w-[40%] h-48 bg-red-300 flex justify-center items-center rounded-xl'>
        <Image source={require("../../assets/images/Honey-Lime-Peach-Fruit-Salad-3-725x725-1-removebg-preview 1.png")} />
       <View>
        <Text className='text-[#27214D] font-jost-medium py-2'>{text}</Text>
        <View className='flex flex-row items-center'>
        <Image source={require("../../assets/images/Group.png")} />
        <Text className='text-[#F08626]'>{price}</Text>
        <View className='flex w-6 h-6 bg-[#FFF2E7] rounded-full justify-center'>
            <Text className='text-[#FFA451] text-2xl'>+</Text>
        </View>
        </View>
        </View>
    </View>
  )
}