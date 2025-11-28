import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// สีหลัก: Dark Teal / Navy Blue
const PRIMARY_TEXT = '#0F172A'; // Slate-900
const ACCENT_COLOR = '#10B981'; // Emerald-500
const BACKGROUND_COLOR = '#F0FDF4'; // Emerald-50


const ProfileInfoItem = ({ label, value, iconName }) => (
  <View className="mb-4">
    <Text className="text-xs text-gray-500 font-medium uppercase mb-1 ml-3">{label}</Text>
    <View className="flex-row items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm shadow-gray-200/50">
      <Ionicons name={iconName} size={20} color={ACCENT_COLOR} style={{ marginRight: 15 }} />
      <Text className="text-gray-700 font-medium text-base flex-1">{value}</Text>
      <Ionicons name="lock-closed-outline" size={16} color="#C0C0C0" />
    </View>
  </View>
);

const UserProfile = () => {
  const [user] = useState({
    username: 'ขอความเมตตาพี่มารค์สุดหล่อ', 
    firstName: 'ณัฐชานนท์',
    lastName: 'ธนทรรศ์สกุล',
    email: 'nutchanonza161248@email.com',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/25/Slime_Rimuru.png', 
  });

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: BACKGROUND_COLOR }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        
      
        <View className="flex-row items-center px-5 pt-6 pb-2">
          <Text className="flex-1 text-center text-2xl font-extrabold" style={{ color: PRIMARY_TEXT }}>
            ข้อมูลโปรไฟล์
          </Text>
        </View>


        <View className="items-center mt-6 mb-8 relative">
       
          <View 
            className="w-40 h-40 rounded-full bg-white p-1 border-4 justify-center items-center overflow-hidden shadow-2xl shadow-green-500/50"
            style={{ borderColor: ACCENT_COLOR, borderWidth: 3 }}>
            {user.image ? (
              <Image source={{ uri: user.image }} className="w-full h-full rounded-full"/>
            ) : (
              <View className="w-full h-full bg-[#D1FAE5] justify-center items-center rounded-full">
                <Ionicons name="person" size={72} color={ACCENT_COLOR} />
              </View>
            )}
          </View>

          <Text className="mt-5 text-3xl font-extrabold" style={{ color: PRIMARY_TEXT }}>
            {user.firstName} {user.lastName}
          </Text>
          <Text className="text-base font-semibold text-gray-500 mt-1">
            @{user.username}
          </Text>
        </View>

        <View className="w-[90%] mx-auto bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          
          <Text className="text-xl font-bold text-gray-700 mb-6 border-b border-gray-200 pb-3">
            รายละเอียดบัญชี
          </Text>

  
          <ProfileInfoItem label="Username" value={user.username} iconName="at-circle-outline" />
          <ProfileInfoItem label="ชื่อ - นามสกุล" value={`${user.firstName} ${user.lastName}`} iconName="person-outline" />
          <ProfileInfoItem label="อีเมล" value={user.email} iconName="mail-outline" />

       
          
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

export default UserProfile;