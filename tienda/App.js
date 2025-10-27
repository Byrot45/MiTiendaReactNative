import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Menu from './Menu';
import Detalles from './detalles';
import Productos from './Productos'
export default function App() {
  return (
    <NavigationContainer>
      <Menu />
    </NavigationContainer>
  );
}