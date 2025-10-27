import { Text, SafeAreaView, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import Login from './LoginAdmin';
import Altas from './altas';
import Seleccion from './seleccion';
import Moodificaciones from './Modificaciones';
import Productos from './Productos';
import Menu from './Menu';

export default function App() {
  return (
   <NavigationContainer>
      <Menu />
    </NavigationContainer>
  );
}
