import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import DishCard from '@/components/DishCard'

export default function home() {
  return (
    <ScrollView className='flex-1 bg-[#ffffff]'>
        <Text className='text-[#27214D] font-jost-medium text-2xl'>Recommended Combo</Text>
        <View className='flex flex-row gap-6 justify-center'>
            <DishCard text='Honey lime combo' price='2,000'/>
            <DishCard text='Berry mango combo' price='8,000'/>
        </View>
    </ScrollView>
  )
}