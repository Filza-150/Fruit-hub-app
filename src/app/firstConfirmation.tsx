import { View, Image, Text} from 'react-native'
import React from 'react'
import ThemeBtn from '@/components/ThemeBtn';

export default function firstConfirmation() {
  return (
    <View className='flex-1 items-center bg-[#FFFFFF]'>
        <View className='flex w-full h-[60%] bg-[#FFA451] justify-center items-center pt-16'>
        <Image
          source={require('../../assets/images/imgbin-basket-of-fruit-cartoon-fruits-basket-still-life-illustration-zT8c0qVNxL2hbA3BBdz73AmJr-removebg-preview (1) 1.png')}
          />
        </View>
        <View className='w-[93%] my-11'>
            <Text className='text-[#27214D] font-semibold text-xl'>Get The Freshest Fruit Salad Combo</Text>
            <Text className='text-[#5D577E]'>We deliver the best and freshest fruit salad in town. 
                Order for a combo today!!!</Text>
        </View>
        <ThemeBtn text="Lets Continue" route="./secondConfirmation" />
    </View>
  );
}