import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import UsuarioScreen from '../components/Usuario';
import HomeScreen from '../components/Home';
import ProdutoScreen from '../components/Produto';

import { Icon } from 'react-native-paper';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
function BottomNav() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: { height: 80, paddingTop: 10 },
        tabBarLabelStyle: { fontSize: 16 },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: () => <Icon source="home" size={24} />,
        }}
      />
      <Tab.Screen
        name="Produto"
        component={ProdutoScreen}
        options={{
          headerShown: false,
          tabBarIcon: () => <Icon source="paw" size={24} />,
        }}
      />
      <Tab.Screen
        name="Usuario"
        component={UsuarioScreen}
        options={{
          headerShown: false,
          tabBarIcon: () => <Icon source="account" size={24} />,
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomNav;
