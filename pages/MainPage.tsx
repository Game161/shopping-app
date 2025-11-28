import { View, Text, ScrollView, TouchableOpacity, Image, FlatList, StyleSheet } from 'react-native'
import React from 'react'
import { items } from '../data/items' 
// ไม่มีการใช้ Lucid ตามที่คุณร้องขอ

// กำหนด Type สำหรับสินค้าเพื่อความชัดเจน
interface items {
    id: number;
    name: string;
    price: number;
    description: string;
    image: string;

}

const MainPage = ({ navigation }: any) => {

    const renderProductCard = ({ item: i }: { item: items }) => (
        <TouchableOpacity 
            key={i.id} 
            className='flex-1 mx-2 bg-white rounded-xl mb-5 overflow-hidden shadow-lg border border-gray-100'
            onPress={() => navigation.navigate('Detail', { items: i })}
        >
            {/* ส่วนรูปภาพ - ใช้ padding-top เพื่อจำลอง Aspect Ratio 1:1 */}
            <View className='bg-gray-100 overflow-hidden'> 
                <Image 
                    source={{ uri: i.image }} 
                    className='w-full h-40' // ล็อกความสูงตามเดิม แต่ควรใช้ Aspect Ratio จริงๆ
                    resizeMode='cover'
                />
            </View>

            <View className='p-3'>
                <View className='flex-row items-center mb-1'>
                    <Text className='text-xs text-indigo-500 font-medium'>
                        {i.description.toUpperCase()}
                    </Text>
                </View>

                <Text 
                    className='text-base text-gray-800 font-bold mb-1'
                    numberOfLines={2}
                >
                    {i.name}
                </Text>

                <Text className='text-xl text-red-600 font-extrabold mb-2'>
                    ฿{i.price.toLocaleString()}
                </Text>
                
              
            </View>
        </TouchableOpacity>
    );

    return (
        <View className='flex-1 bg-gray-50'>
            <FlatList
                data={items}
                renderItem={renderProductCard}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2} // แสดง 2 คอลัมน์
                contentContainerStyle={{ paddingHorizontal: 4, paddingVertical: 10 }} // เว้นขอบด้านข้างสำหรับ FlatList
                ListHeaderComponent={() => (
                    <View className='p-6 pt-0'>
                      
                        
                        {/* ส่วนแสดงสินค้าทั้งหมด */}
                        <Text className='text-2xl font-bold text-gray-800 mb-4'>
                            สินค้าทั้งหมด
                        </Text>
                    </View>
                )}
            />
        </View>
    )
}

export default MainPage