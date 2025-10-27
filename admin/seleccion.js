import React, { Component } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';

export default class Menu extends Component {
    constructor(props) {
        super(props);
        this.state = {};
    }

    render() {
        return (
            <View style = {styles.ContenedorPrincipal}>
                
                <View style = {styles.ContenedorBotones}>
                  <TouchableOpacity style = {styles.Boton}>
                    <Text style = {styles.TextoBoton}
                    onPress={() => this.props.navigation.navigate('Altas')}
                    >
                    Dar de alta un producto<
                    /Text>
                  </TouchableOpacity>

                  <TouchableOpacity style = {styles.Boton}>>
                    <Text style = {styles.TextoBoton}
                    onPress={() => this.props.navigation.navigate('Productos')}>
                    Modificar o borrar un producto<
                    /Text>
                  </TouchableOpacity>



                </View>

            </View>
        );
    }
}
 const styles = StyleSheet.create({

ContenedorPrincipal: {
  display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: 350,
       

        top: 10,
        left: "5%",

        paddingTop: 30,

      borderRadius: 40,
},

Boton: {
display: 'flex',
justifyContent: 'center',
alignItems: 'center',
       
width: 300,
height: 150,
borderRadius: 60,

padding: 10,
marginTop: 10,
marginBottom: 40,

backgroundColor: 'orange'
},

TextoBoton: {
       fontSize: 30,
       justifyContent: 'center',
       textAlign: 'center',
       color: 'white',
     }

 });
