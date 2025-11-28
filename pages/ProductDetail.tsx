import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const ProductDetail = ({route, navigation}:any) => {
  const { items } = route.params;

  return (
    <ScrollView className='flex-1 bg-gray-50'> 
       
        <View className='bg-white shadow-md'>
            <Image 
                className='w-full h-80' 
                source={{uri: items.image}} 
                resizeMode='cover'
            />
        </View>

        <View className='p-6'>
           
            <Text className='text-4xl font-extrabold text-gray-800 mb-2'>
                {items.name}
            </Text>


            <Text className='text-3xl font-bold text-blue-600 mb-4'>
                ฿{items.price.toLocaleString()}
            </Text>

            <View className='h-[1px] bg-gray-200 my-4'></View>

      
            <Text className='text-xl font-semibold text-gray-800 mb-2'>
                รายละเอียด
            </Text>
            <Text className='text-base text-gray-600 leading-relaxed mb-6'>
                {items.description}
            </Text>
        </View>

       
        <View className='p-6 border-t border-gray-200 bg-white'>
            <TouchableOpacity className='bg-blue-600 rounded-xl p-4 items-center shadow-lg'>
                <Text className='text-white text-lg font-bold'>
                    เพิ่มลงในตะกร้า
                </Text>
            </TouchableOpacity>
        </View>
    </ScrollView>
  )
}

export default ProductDetail