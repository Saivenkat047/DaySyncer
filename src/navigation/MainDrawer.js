// MainDrawer.js
import React, { useContext, useState } from 'react';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import HabitsStack from './HabitsStack';
import PlayStack from './PlayStack';
import UserSwitcherScreen from '../screens/UserSwitcherScreen';
import { HabitContext } from '../context/HabitContext';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
const [userOpen, setUserOpen] = useState(false);
  const { userName, setActiveUser } = useContext(HabitContext);

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{flex:1, justifyContent:'space-between'}}>
      <View>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{userName ? userName[0].toUpperCase() : '?'}</Text>
          </View>
          <View>
            <Text style={styles.name}>{userName || 'Guest'}</Text>
            <TouchableOpacity onPress={() => {
props.navigation.closeDrawer?.();
props.navigation.navigate('UserSwitcher');
}}>
              <Text style={styles.switch}>Switch user</Text>
            </TouchableOpacity>
          </View>
        </View>

        <DrawerItem
          label="Habits"
          onPress={() => props.navigation.navigate('HabitsStack')}
          icon={({ color, size }) => <Ionicons name="list" size={size} color={'white'} />}
          labelStyle={{ color: '#E6EEF8' }}
        />
        <DrawerItem
          label="Play"
          onPress={() => props.navigation.navigate('PlayStack')}
          icon={({ color, size }) => <Ionicons name="game-controller" size={size} color={'white'} />}
          labelStyle={{ color: '#E6EEF8' }}
        />       
         {/* Separation Line */}
        {/* <View style={{ height: 1, backgroundColor: '#E0E0E0', marginVertical: 8 }} /> */}

        {/* user Dropdown */}
        {/* <TouchableOpacity onPress={() => setUserOpen(!userOpen)}>
          <View style={{ flexDirection: 'row', alignItems: 'center',justifyContent:'space-between' }}>
            <Text style={styles.switch}>Switch user</Text>
            <Ionicons name={userOpen ? 'chevron-up' : 'chevron-down'} size={20} color="white" />
          </View>
        </TouchableOpacity> */}

        {/* {userOpen && (
            <UserSwitcherScreen/>
        )} */}
      </View>

      <View style={{padding: 16}}>
        <Text style={{color:'#9FB4C8', fontSize:12}}>v1.0</Text>
      </View>
    </DrawerContentScrollView>
  );
}

export default function MainDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: '#071428' },
        drawerActiveTintColor: '#E6EEF8',
        drawerInactiveTintColor: '#9FB4C8',
      }}
      drawerContent={(props) => <CustomDrawerContent {...props} />}
    >
      <Drawer.Screen name="HabitsStack" component={HabitsStack} options={{ title: 'Habits' }} />
      <Drawer.Screen name="PlayStack" component={PlayStack} options={{ title: 'Play' }} />
      <Drawer.Screen
    name="UserSwitcher"
    component={UserSwitcherScreen}
    options={{
      drawerItemStyle: { display: 'none' }, // hides it from visible drawer list
      // if you want full-screen header you can override headerShown here
      headerShown: false,
    }}
  />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, gap:12 },
  avatar: { width:50, height:50, borderRadius:25, backgroundColor:'#0b1220', alignItems:'center', justifyContent:'center', marginRight:12 },
  avatarText:{ color:'#E6EEF8', fontWeight:'800' },
  name:{ color:'#E6EEF8', fontWeight:'700' },
  switch:{ color:'#60A5FA', marginTop:6 }
});
