import { View, Text, ScrollView, Image, TextInput } from 'react-native'
import React from 'react'
import DishCard from '@/components/DishCard'

export default function home() {
  return (
    <ScrollView className='flex-1 bg-[#ffffff]'>

        <View className='flex items-center '>
            <View className='flex flex-row w-[90%] relative mt-16'>
                <Image source={require("../../assets/images/Group (2).png")} />
                <Image className='absolute right-0 -bottom-6' source={require("../../assets/images/Group 25.png")} />
            </View>
            <View className='w-[90%] my-6'>
                <Text className='text-[#27214D] font-jost-medium text-2xl'>
                    Hello Tony, What fruit salad combo do you want today?</Text>
            </View>
            <View className='flex flex-row w-[90%]'>
                <View>
                    <TextInput className='bg-[#F3F4F9] rounded-xl w-80 h-14 mb-10' placeholder='Search for fruit salad combos' />
                </View>
                <View className='w-14 h-14  justify-center items-center'>
                <Image source={require("../../assets/images/Group 6.png")} />
                </View>
            </View>
        </View>


        
        <Text className='text-[#27214D] font-jost-medium text-2xl pb-5 mx-6'>Recommended Combo</Text>


        <View className='flex flex-row gap-6 justify-center '>
            <DishCard text='Honey lime combo' price='2,000'
             imageUrl={require("../../assets/images/Honey-Lime-Peach-Fruit-Salad-3-725x725-1-removebg-preview 1.png")}
             route={{
                pathname: "./product",
                params: {
                    text: "Honey lime combo",
                    price: "2,000",
           image: Image.resolveAssetSource(
      require("../../assets/images/Honey-Lime-Peach-Fruit-Salad-3-725x725-1-removebg-preview 1.png")
    )?.uri ?? "",
 },
  }}
            />
            <DishCard text='Berry mango combo' price='8,000'
            imageUrl={require("../../assets/images/Glowing-Berry-Fruit-Salad-8-720x720-removebg-preview 1.png")}
            route={{
                pathname: "./product",
                params: {
                    text: "Berry mango combo",
                    price: "8,000",
            image: Image.resolveAssetSource(
      require("../../assets/images/Glowing-Berry-Fruit-Salad-8-720x720-removebg-preview 1.png")
    )?.uri ?? "",
 },
  }}
            />
        </View>

        <View className='flex flex-row gap-8 my-6 justify-center items-center mt-12'>
            <Text className='text-[#27214D] font-jost-medium text-2xl'>Hottest</Text>
            <Text className='text-[#938DB5] font-jost-medium text-lg'>Popular</Text>
            <Text className='text-[#938DB5] font-jost-medium text-lg'>New combo</Text>
            <Text className='text-[#938DB5] font-jost-medium text-lg'>Top</Text>
        </View>

            <View className='flex flex-row gap-4  w-[90%] mx-8'>
                <DishCard text='Quinoa fruit salad' price='10,000'
            imageUrl={require("../../assets/images/breakfast-quinoa-and-red-fruit-salad-134061-1-removebg-preview 1.png")}
            className="bg-[#FFFAEB] w-36 h-44"
            route={{
                pathname: "./product",
                params: {
                    text: "Quinoa fruit salad",
                    price: "10,000",
            image: Image.resolveAssetSource(
      require("../../assets/images/breakfast-quinoa-and-red-fruit-salad-134061-1-removebg-preview 2.png")
    )?.uri ?? "",
 },
  }}
            />

            <DishCard text='Tropical fruit salad' price='10,000'
            imageUrl={require("../../assets/images/Best-Ever-Tropical-Fruit-Salad8-WIDE-removebg-preview 1.png")}
            className="bg-[#FEF0F0] w-36 h-44"
             route={{
                pathname: "./product",
                params: {
                    text: "Tropical fruit salad",
                    price: "10,000",
            image: Image.resolveAssetSource(
      require("../../assets/images/Best-Ever-Tropical-Fruit-Salad8-WIDE-removebg-preview 1.png")
    )?.uri ?? "",
 },
  }}
            />
            <DishCard text='Tropical fruit salad' price='10,000'
            imageUrl={require("../../assets/images/Best-Ever-Tropical-Fruit-Salad8-WIDE-removebg-preview 1.png")}
            className="bg-[#FEF0F0] w-36 h-44"
             route={{
                pathname: "./product",
                params: {
                    text: "Tropical fruit salad",
                    price: "10,000",
                    image: Image.resolveAssetSource(
      require("../../assets/images/Best-Ever-Tropical-Fruit-Salad8-WIDE-removebg-preview 1.png")
    )?.uri ?? "",
 },
  }}
            />
            </View>
    </ScrollView>
  )
}