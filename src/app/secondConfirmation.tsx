import { View, Image, Text, TextInput } from 'react-native'
import React from 'react'
import ThemeBtn from '@/components/ThemeBtn';

export default function secondConfirmation() {
  return (
    <View className='flex-1 items-center bg-[#FFFFFF]'>
        <View className='flex w-full h-[60%] bg-[#FFA451] justify-center items-center pt-24'>
        <Image
          source={require('../../assets/images/kisspng-fruit-basket-clip-art-5aed5301d44408 1.png')}
          />
          <Image className='mt-2' source={require("../../assets/images/Ellipse 1.png")} />
        </View>
        <View className='w-[90%] my-12'>
                    <Text className='text-[#27214D] font-semibold text-xl pb-5 font-jost-medium'>
                        What is your firstname?</Text>
                    <TextInput className='bg-[#F3F1F1] rounded-lg w-full h-14' placeholder='Tony' />
                </View>
        <ThemeBtn text="Start Ordering" route="./home" />
    </View>
  )
}