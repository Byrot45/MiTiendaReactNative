import React, { Component } from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { createClient } from '@supabase/supabase-js';

export default class Login extends Component {
 

 constructor(props) {
    super(props);
    this.state = {
      Nombre: '',
      Correo:'',
      Password:'',
    };
  }
 render() {
const supabaseUrl = ''
const supabaseKey = ''

const supabase = createClient(supabaseUrl, supabaseKey)

const NuevoRegistro = async () =>
{

    
  const { data, error } = await supabase
  .from('Usuarios')
  .insert([
    { Nombre: this.state.Nombre, Correo: this.state.Correo,Password: this.state.Password},
  ])
  .select()
  if(error){
    Alert.alert("Error")
  }
  else
  {
    Alert.alert("Sus datos se insertaron")
  }

}

    return (
      // Imagen de fondo
      <ImageBackground 
        source={require('./images/PaginaRegistro.png')} 
        resizeMode='cover' 
        style={styles.ImagenFondo} // ID 
      >
        <View style={styles.container}>
          <Text style={styles.Titulo}>Registro</Text>

          {/* Campos de TextInput */}
          <View style={styles.ContenedorInput}>
            <TextInput 
              style={styles.Input}
              placeholder="Nombre completo" 
              placeholderTextColor="#999" 
              textAlign="left" 
              onChangeText={Nombre => this.setState({Nombre})}
            />
          </View>

         
          <View style={styles.ContenedorInput}>
            <TextInput 
              style={styles.Input}
              placeholder="Correo" 
              placeholderTextColor="#999" 
              textAlign="left" 
              onChangeText={Correo => this.setState({Correo})}
            />
          </View>

          <View style={styles.ContenedorInput}>
            <TextInput 
              style={styles.Input}
              placeholder="Contraseña" 
              placeholderTextColor="#999" 
              secureTextEntry={true}
              textAlign="left" 
              onChangeText={Password => this.setState({Password})}
            />
          </View>

          {/* Botón de registro */}
          <TouchableOpacity style={styles.BotonRegistro}>
            <Text style={styles.TextoBoton} onPress = {NuevoRegistro}>Registrarse</Text>
          </TouchableOpacity>

        
           
        </View>
      </ImageBackground>
    );
  }
}

// Estilos
const styles = StyleSheet.create({
  ImagenFondo: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20, 
  },
  Titulo: {
    fontSize: 30,
    marginBottom: 30,
    color: '#000',
    fontWeight: 'bold',
  },
  ContenedorInput: {
    borderWidth: 1,
    borderRadius: 25,
    borderColor: '#ccc',
    width: '100%', 
    height: 50,
    marginBottom: 15,
    justifyContent: 'center', 
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  Input: {
    width: '100%',
    height: '100%',
    textAlign: 'left', 
  },
  BotonRegistro: {
    backgroundColor: '#ffffff',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%', 
    marginTop: 20, 
  },
  TextoBoton: {
    color: '#000000', 
    fontSize: 18,
    fontWeight: 'bold', 
  },

});