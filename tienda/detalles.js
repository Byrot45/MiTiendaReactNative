import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mgddtgpfayvltocmcwlk.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1nZGR0Z3BmYXl2bHRvY21jd2xrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzk4OTk2MTIsImV4cCI6MjA1NTQ3NTYxMn0.s_2kg5rVjEU9VlDmiY94ckNLI8nqdsEB6el9t_uckvY';
const supabase = createClient(supabaseUrl, supabaseKey);

export default class Detalles extends Component {
  state = {
    nombre: '',
    imagenUrl: '',
    descripcion: '',
    precio: '',
    loading: true,
  };

  async componentDidMount() {
    const { id } = this.props.route.params;
    try {
      const { data: Productos, error } = await supabase
        .from('Productos_duplicate')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      this.setState({
        nombre: Productos.Nombre,
        imagenUrl: Productos.Imagen,
        descripcion: Productos.Descripcion,
        precio: Productos.Precio,
        loading: false,
      });
    } catch (error) {
      console.error(error);
      this.setState({ loading: false });
    }
  }

  render() {
    const { nombre, imagenUrl, descripcion, precio, loading } = this.state;

    if (loading) {
      return <ActivityIndicator size="large" color="orange" style={{ flex: 1 }} />;
    }

    return (
      <View style={styles.container}>
        <Text style={styles.title}>{nombre}</Text>
        {imagenUrl ? (
          <Image source={{ uri: imagenUrl }} style={styles.image} />
        ) : (
          <Text>No hay imagen disponible</Text>
        )}
        <Text style={styles.price}>${precio}</Text>
        <Text style={styles.description}>{descripcion}</Text>

        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Comprar ahora</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 10,
    marginBottom: 15,
  },
  price: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  buyButton: {
    backgroundColor: 'orange',
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginTop: 20,
  },
  buyButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
