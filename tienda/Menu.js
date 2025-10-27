import React, { Component } from 'react';
import { View, Text, ImageBackground, StyleSheet} from 'react-native';
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from "./Login";
import Registro from "./Registro"
import Productos from "./Productos"
import Detalles from "./detalles"
 const Stack = createNativeStackNavigator();
 
export default class Menu extends Component {
constructor(props) {
  super(props);
  this.state = {

  };

}

  render() {

    
    return(
    
   
        <Stack.Navigator>

        
              
             <Stack.Screen name = "Login" component = {Login} />

              <Stack.Screen name = "Registro" component = {Registro} />

              <Stack.Screen name = "Productos" component = {Productos}
              options={{ headerLeft: null }}/>


              <Stack.Screen name = "Detalles" component = {Detalles}/>
        </Stack.Navigator>
    );
    
  }
}