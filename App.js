import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import SapiScreen from './screens/SapiScreen';
import DombaScreen from './screens/DombaScreen';
import KambingScreen from './screens/KambingScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: '#1565C0' },
          headerTintColor: '#fff',
          headerTitleAlign: 'center',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Farm Apps_029' }}/>
        <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Farm Apps_029', headerBackVisible:false }}/>
        <Stack.Screen name="Sapi" component={SapiScreen} options={{ title: 'Category' }}/>
        <Stack.Screen name="Domba" component={DombaScreen} options={{ title: 'Category' }}/>
        <Stack.Screen name="Kambing" component={KambingScreen} options={{ title: 'Category' }}/>
        <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Detail Data' }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}