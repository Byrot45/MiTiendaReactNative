import React, { Component } from 'react';
import {
  Text,
  View,
  TextInput,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator
} from 'react-native';
import { createClient } from '@supabase/supabase-js';
import * as ImagePicker from 'expo-image-picker';
import { decode } from 'base64-arraybuffer';

const supabaseUrl = 'https://mgddtgpfayvltocmcwlk.supabase.co';
const supabaseKey =  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1nZGR0Z3BmYXl2bHRvY21jd2xrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzk4OTk2MTIsImV4cCI6MjA1NTQ3NTYxMn0.s_2kg5rVjEU9VlDmiY94ckNLI8nqdsEB6el9t_uckvY';

const supabase = createClient(supabaseUrl, supabaseKey);

export default class Altas extends Component {
  constructor(props) {
    super(props);
    this.state = {
      filedata: '',
      publicURL: '',
      producto: '',
      cantidad: '',
      precio: '',
      descripcion: '',
      loading: false,
      error: null
    };
  }

  handleImageUpload = async () => {
    this.setState({ loading: true, error: null });
    
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: true
      });

      if (result.canceled) {
        this.setState({ loading: false });
        return;
      }

      const base64Data = result.assets[0].base64;
      const fileName = `producto_${Date.now()}.jpg`;

      // Subir imagen a Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('Imagenes')
        .upload(fileName, decode(base64Data), {
          contentType: 'image/jpeg'
        });

      if (uploadError) throw uploadError;

      // Obtener URL pública
      const { data: { publicUrl } } = supabase.storage
        .from('Imagenes')
        .getPublicUrl(uploadData.path);

      this.setState({ 
        filedata: base64Data,
        publicURL: publicUrl,
        loading: false
      });

    } catch (error) {
      console.error('Error uploading image:', error);
      this.setState({ 
        error: 'Error al subir la imagen',
        loading: false
      });
      Alert.alert('Error', 'No se pudo subir la imagen');
    }
  };

  handleSaveProduct = async () => {
    const { publicURL, producto, cantidad, precio } = this.state;

    // Validaciones
    if (!publicURL) {
      Alert.alert('Error', 'Debes seleccionar una imagen del producto');
      return;
    }

    if (!producto.trim()) {
      Alert.alert('Error', 'El nombre del producto es requerido');
      return;
    }

    if (!cantidad || isNaN(Number(cantidad))) {
      Alert.alert('Error', 'Ingresa una cantidad válida');
      return;
    }

    if (!precio || isNaN(Number(precio))) {
      Alert.alert('Error', 'Ingresa un precio válido');
      return;
    }

    this.setState({ loading: true, error: null });

    try {
      const { data, error } = await supabase
        .from('Productos')
        .insert([{
          Imagen: publicURL, // URL completa de la imagen
          Nombre: producto.trim(),
          Cantidad: cantidad,
          Precio: precio,
          Descripcion: this.state.descripcion.trim() || null
        }]);

      if (error) throw error;

      Alert.alert('Éxito', 'Producto registrado correctamente');
      
      // Resetear formulario
      this.setState({
        filedata: '',
        publicURL: '',
        producto: '',
        cantidad: '',
        precio: '',
        descripcion: '',
        loading: false
      });

    } catch (error) {
      console.error('Error saving product:', error);
      this.setState({ 
        error: 'Error al guardar el producto',
        loading: false
      });
      Alert.alert('Error', 'No se pudo guardar el producto');
    }
  };

  renderImagePreview = () => {
    // Prioridad: 1. Base64 (nueva imagen), 2. URL pública, 3. Placeholder
    if (this.state.filedata) {
      return (
        <Image
          source={{ uri: `data:image/jpeg;base64,${this.state.filedata}` }}
          style={styles.imagenPreview}
        />
      );
    } else if (this.state.publicURL) {
      return (
        <Image
          source={{ uri: this.state.publicURL }}
          style={styles.imagenPreview}
        />
      );
    } else {
      return (
        <Image
          source={require('./Imagenes/placeholder.jpg')}
          style={styles.imagenPreview}
        />
      );
    }
  };

  render() {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Registrar Nuevo Producto</Text>

        {/* Sección de imagen */}
        <View style={styles.imageSection}>
          {this.renderImagePreview()}
          <TouchableOpacity 
            style={styles.uploadButton}
            onPress={this.handleImageUpload}
            disabled={this.state.loading}
          >
            <Text style={styles.uploadButtonText}>
              {this.state.loading ? 'Cargando...' : 'Seleccionar Imagen'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Formulario */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nombre del Producto*</Text>
          <TextInput
            style={styles.input}
            value={this.state.producto}
            onChangeText={(producto) => this.setState({ producto })}
          
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Cantidad*</Text>
          <TextInput
            style={styles.input}
            value={this.state.cantidad}
            onChangeText={(cantidad) => this.setState({ cantidad })}
          
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Precio Unitario*</Text>
          <TextInput
            style={styles.input}
            value={this.state.precio}
            onChangeText={(precio) => this.setState({ precio })}
            
            
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={this.state.descripcion}
            onChangeText={(descripcion) => this.setState({ descripcion })}
            multiline
            numberOfLines={4}
            placeholder="Descripción detallada del producto..."
          />
        </View>

        {/* Botón de guardar */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={this.handleSaveProduct}
          disabled={this.state.loading}
        >
          {this.state.loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.saveButtonText}>Guardar Producto</Text>
          )}
        </TouchableOpacity>

        {/* Mostrar error si existe */}
        {this.state.error && (
          <Text style={styles.errorText}>{this.state.error}</Text>
        )}
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 25,
    textAlign: 'center',
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 25,
  },
  imagenPreview: {
    width: 200,
    height: 200,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 15,
    backgroundColor: '#f1f1f1',
  },
  uploadButton: {
    backgroundColor: '#3498db',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  uploadButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#27ae60',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    color: '#e74c3c',
    textAlign: 'center',
    marginTop: 15,
  },
});