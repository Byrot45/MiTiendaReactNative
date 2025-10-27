import React, { Component } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity,
 ImageBackground, Alert} from 'react-native';
 import { createClient } from '@supabase/supabase-js';

export default class Login extends Component {
    constructor(props) {
        super(props);
        this.state = {
          UsuarioEnviado: '',
          ContraseñaEnviada: '', 
        };
        this.ComparacionInicio = this.ComparacionInicio.bind(this);



    }
  ComparacionInicio = async () => {
    const {UsuarioEnviado, ContraseñaEnviada} = this.state;

     if (!UsuarioEnviado || !ContraseñaEnviada) {
      Alert.alert('Error', 'Por favor, completa todos los campos');
      return;
    }
    
        const supabaseUrl = '';

        const supabaseKey = '';
        const supabase = createClient(supabaseUrl,supabaseKey);

      let { data: Administradores, error } = await supabase
      .from('Administradores')
      .select('*')
      .ilike('User', `%${UsuarioEnviado}%`);
      if (error)
      {
         Alert.alert('Error', 'No se pudo realizar la búsqueda:' + error.message);
      }
      else if (Administradores.length === 0)
      {
        Alert.alert('Error', 'No se encontró el usuario');
      }
      else
      {
      if (Administradores[0].Password === ContraseñaEnviada)
      {
        Alert.alert('Éxito', 'Inicio de sesión exitoso');
        this.props.navigation.navigate('Seleccion')
      }
      else
      {
         Alert.alert('Error', 'Correo o contraseña incorrectos');
      }
      }
  }
    render() {
               

        return(
         
          

            <ImageBackground
             source={require('./Imagenes/LoginAdmin.png')}

           style={styles.backgroundImage}>
            <View style = {styles.ContenedorLogin}>

              <Text style = {styles.TextoTitulo}>
              Administrador
              </Text>

            <View style = {styles.ContenedorInputs}>
              <TextInput style = {styles.InputDatos}
              placeholder = "Usuario"
              onChangeText = {(UsuarioEnviado) => this.setState({UsuarioEnviado})}>
              </TextInput>

              <TextInput style = {styles.InputDatos}
              placeholder = "Contraseña"
              secureTextEntry={true}
              onChangeText = {(ContraseñaEnviada) => this.setState({ContraseñaEnviada})}>
              </TextInput>

            </View>

             <TouchableOpacity style = {styles.BotonEnvio}
             onPress = {this.ComparacionInicio}>
             <Text style = {styles.TextoBoton}>Iniciar sesion</Text>
              </TouchableOpacity>

            </View>
            
          </ImageBackground>
        );
    }
   
}
 const styles = StyleSheet.create({

     backgroundImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    },
  

      ContenedorLogin:
      {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: 350,
       

        top: 240,
        left: '5%',

        paddingTop: 30,

      borderRadius: 40,

        backgroundColor: 'white'
      },
      TextoTitulo: {
        fontSize: 20,
        color: 'gray',
        paddingBottom: 10,
      },
      InputDatos: {
        width: 300,
        paddingLeft: 10,
        borderWidth: 1,
        borderColor: 'black',
        borderRadius: 20,
        paddingRight: 50,
        marginBottom: 40,
        color: 'gray'
      },
     BotonEnvio: {
       display: 'flex',
       justifyContent: 'center',
       alignItems: 'center',
       
       width: 200,
       height: 50,
       borderRadius: 30,

       padding: 10,
       marginTop: 10,
       marginBottom: 40,

       backgroundColor: 'orange',
     },
     TextoBoton: {
       fontSize: 20,
       color: 'white',
     }

    });
