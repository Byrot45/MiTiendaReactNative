import React, { Component } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Seleccion from './seleccion';
import Login from './LoginAdmin';
import Altas from './altas';
import Productos from './Productos';
import Modificaciones from './Modificaciones';

const Stack = createNativeStackNavigator();

export default class Menu extends Component {
  render() {
    return (
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Productos" component={Productos} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Altas" component={Altas} />
        <Stack.Screen name="Seleccion" component={Seleccion} />
        <Stack.Screen name="Modificaciones" component={Modificaciones} />
      </Stack.Navigator>
    );
  }
}

