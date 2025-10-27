import React, { Component } from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { NavigationContainer } from '@react-navigation/native'
import { createClient } from '@supabase/supabase-js';


export default class Login extends Component {
  constructor(props) {
    super(props);
    this.state = {
      CorreoIngresado: '', // Estado para el correo
      PasswordIngresado: '', // Estado para la contraseña
    };
    this.ComparacionInicioSesion = this.ComparacionInicioSesion.bind(this);
  }

  ComparacionInicioSesion = async () => {
    const { CorreoIngresado, PasswordIngresado } = this.state;

  
    if (!CorreoIngresado || !PasswordIngresado) {
      Alert.alert('Error', 'Por favor, completa todos los campos');
      return;
    }

    const supabaseUrl = '';
    const supabaseKey = '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Buscar usuario por correo
    let { data: Usuarios, error } = await supabase
      .from('Usuarios')
      .select('*')
      .ilike('Correo', `%${CorreoIngresado}%`);

    if (error) {
      Alert.alert('Error', 'No se pudo realizar la búsqueda');
    } else if (Usuarios.length === 0) {
      Alert.alert('Error', 'No se encontró el usuario');
    } else {
      // Comparar contraseña
      if (Usuarios[0].Password === PasswordIngresado) {
        Alert.alert('Éxito', 'Inicio de sesión exitoso');
        this.props.navigation.navigate('Productos')
        // Aquí puedes redirigir al usuario a otra pantalla
        // this.props.navigation.navigate('Home');
      } else {
        Alert.alert('Error', 'Correo o contraseña incorrectos');
      }
    }
  };

  render() {
    return (
     
      <ImageBackground
        source={require('./images/PaginaInicioSesion.png')}
        resizeMode='cover'
        style={styles.ImagenFondo}
      >
        <View style={styles.container}>
         
          {/* Text Inputs */}
          <View style={styles.ContenedorTextCorreo}>
            <TextInput
              style={styles.TICorreo}
              placeholder="Correo electrónico"
              placeholderTextColor="#999"
              onChangeText={(CorreoIngresado) => this.setState({ CorreoIngresado })}
              textAlign="left"
            />
          </View>

          <View style={styles.ContenedorTextContrasena}>
            <TextInput
              style={styles.TIContrasena}
              placeholder="Contraseña"
              placeholderTextColor="#999"
              secureTextEntry={true}
              onChangeText={(PasswordIngresado) => this.setState({ PasswordIngresado })}
              textAlign="left"
            />
          </View>

          <View style={styles.ContenedorBoton}>
            <TouchableOpacity
              style={styles.BotonIniciarSesion}
              onPress={this.ComparacionInicioSesion}
            >
              <Text style={styles.TextoBoton}>Iniciar sesión</Text>
            </TouchableOpacity>
          </View>

           <View style={styles.ContenedorPasarRegistro}>
          <Text>¿No tienes cuenta?</Text>
          <TouchableOpacity
          onPress={() => this.props.navigation.navigate('Registro')}>
            <View style={styles.BotonPasarRegistro}>
              <Text>Registrate aqui</Text>
             </View>
          </TouchableOpacity>
        </View>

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
  },
  
  ContenedorTextCorreo: {
    borderWidth: 3,
    borderRadius: 40,
    borderColor: 'black',
    width: 300,
    height: 50,
    marginBottom: 20,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  TICorreo: {
    width: '100%',
    height: '100%',
    textAlign: 'left',
  },
  ContenedorTextContrasena: {
    borderWidth: 3,
    borderRadius: 40,
    borderColor: 'black',
    width: 300,
    height: 50,
    marginBottom: -20,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  TIContrasena: {
    width: '100%',
    height: '100%',
    textAlign: 'left',
  },
  ContenedorBoton: {
    width: 250,
    height: 55,
    marginTop: 30,
    alignItems: 'center',
  },
  BotonIniciarSesion: {
    backgroundColor: '#ffae4f',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  TextoBoton: {
    color: '#ffffff',
    fontSize: 25,
  },
  ContenedorPasarRegistro:
  {
    top: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  BotonPasarRegistro: {
    width: 120,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffae4f',
    borderRadius: 20,

  },
});