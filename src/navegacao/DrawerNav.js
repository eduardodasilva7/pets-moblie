import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import Splash from '../components/Splash';
import Login from '../components/Login';
import Home from '../components/Home';
import CustomDrawer from '../view/CustomDrawer';
import Cadastro from '../components/Cadastro';
import Produto from '../components/Produto';

const Drawer = createDrawerNavigator();

export default props => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawer {...props} />}
      drawerPosition="right"
    >
      <Drawer.Screen
        name="Home"
        component={Home}
        options={{ headerTitle: 'Pet' }}
      />
      <Drawer.Screen name="Produto" component={Produto} />
      <Drawer.Screen name="Cadastro" component={Cadastro} />
      <Drawer.Screen name="Login" component={Login} />
      <Drawer.Screen name="Splash" component={Splash} />
    </Drawer.Navigator>
  );
};
