import React, { Component } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { createClient } from '@supabase/supabase-js';
import * as ImagePicker from 'expo-image-picker';
import { decode } from 'base64-arraybuffer';

const supabaseUrl = '';
const supabaseKey = '';
const supabase = createClient(supabaseUrl, supabaseKey);

export default class ModificarProducto extends Component {
  constructor(props) {
    super(props);
    const { producto } = props.route.params;

    this.state = {
      idProducto: producto.id,
      producto: producto.Nombre,
      cantidad: producto.Cantidad.toString(),
      precio: producto.Precio.toString(),
      descripcion: producto.Descripcion,
      imagen: producto.Imagen,
      imagenBase64: null,
      publicURL: producto.Imagen || null,
      loading: false
    };
  }

  actualizarProducto = async () => {
    this.setState({ loading: true });

    try {
      const { data, error } = await supabase
        .from('Productos')
        .update({
          Nombre: this.state.producto,
          Cantidad: this.state.cantidad,
          Precio: this.state.precio,
          Descripcion: this.state.descripcion,
          Imagen: this.state.imagen

        })
        .eq('id', this.state.idProducto);

      if (error) throw error;

      Alert.alert('Éxito', 'Producto actualizado correctamente');
      this.props.navigation.goBack();
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo actualizar el producto');
    } finally {
      this.setState({ loading: false });
    }
  };

  seleccionarNuevaImagen = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: true
      });

      if (result.canceled) return;

      this.setState({ 
        imagenBase64: result.assets[0].base64,
        loading: true
      });

      const fileName = `producto-${Date.now()}.jpg`;
      const { data, error } = await supabase.storage
        .from('Imagenes')
        .upload(fileName, decode(result.assets[0].base64), {
          contentType: 'image/jpeg',
          upsert: true
        });

      if (error) throw error;

      const publicURL = `${supabaseUrl}/storage/v1/object/public/Imagenes/${data.path}`;

      this.setState({
        imagen: publicURL, 
        publicURL,
        loading: false
      });

    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo cargar la imagen');
      this.setState({ loading: false });
    }
  };

  getImageSource = () => {
    if (this.state.imagenBase64) {
      return { uri: `data:image/jpeg;base64,${this.state.imagenBase64}` };
    }
    if (this.state.publicURL) {
      return { uri: this.state.publicURL };
    }
    return require('./Imagenes/placeholder.jpg');
  };

eliminarProducto = async () => {
  Alert.alert(
    'Confirmar eliminación',
    '¿Estás seguro de que deseas eliminar este producto?',
    [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: async () => {
          this.setState({ loading: true });
          try {
            const { error } = await supabase
              .from('Productos')
              .delete()
              .eq('id', this.state.idProducto);

            if (error) throw error;

            Alert.alert('Eliminado', 'Producto eliminado correctamente');
            this.props.navigation.goBack();
          } catch (error) {
            console.error(error);
            Alert.alert('Error', 'No se pudo eliminar el producto');
          } finally {
            this.setState({ loading: false });
          }
        }
      }
    ]
  );
};


  render() {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Modificar Producto</Text>

        <TouchableOpacity 
          onPress={this.seleccionarNuevaImagen}
          disabled={this.state.loading}
        >
          <Image
            style={styles.imagenPreview}
            source={this.getImageSource()}
          />
          <Text style={styles.textoSubir}>
            {this.state.loading ? 'Cargando...' : 'Cambiar Imagen'}
          </Text>
        </TouchableOpacity>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Producto</Text>
          <TextInput
            style={styles.input}
            value={this.state.producto}
            onChangeText={(producto) => this.setState({ producto })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Cantidad</Text>
          <TextInput
            style={styles.input}
            value={this.state.cantidad}
            keyboardType="numeric"
            onChangeText={(cantidad) => this.setState({ cantidad })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Precio</Text>
          <TextInput
            style={styles.input}
            value={this.state.precio}
            keyboardType="numeric"
            onChangeText={(precio) => this.setState({ precio })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, { height: 80 }]}
            value={this.state.descripcion}
            multiline
            onChangeText={(descripcion) => this.setState({ descripcion })}
          />
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={this.actualizarProducto}
          disabled={this.state.loading}
        >
          {this.state.loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Guardar Cambios</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
  style={[styles.button, { backgroundColor: '#F44336' }]} 
  onPress={this.eliminarProducto}
  disabled={this.state.loading}
>
  {this.state.loading ? (
    <ActivityIndicator color="#FFF" />
  ) : (
    <Text style={styles.buttonText}>Eliminar Producto</Text>
  )}
</TouchableOpacity>

      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  imagenPreview: {
    width: 200,
    height: 200,
    borderRadius: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 10,
  },
  textoSubir: {
    textAlign: 'center',
    color: '#4CAF50',
    fontSize: 16,
    marginBottom: 20,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    marginBottom: 5,
    color: '#555',
  },
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 10,
    marginTop: 30,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
