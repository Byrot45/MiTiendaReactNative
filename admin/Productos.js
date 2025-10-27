import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, FlatList, TextInput } from 'react-native';
import { createClient } from '@supabase/supabase-js';


export default class Productos extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Elementos: [],
      EBusqueda: '',
      textoBusqueda: '',
      refrescando: false,
    };

    this.supabaseUrl = '';
    this.supabaseKey = '';
    this.supabase = createClient(this.supabaseUrl, this.supabaseKey);

    this.Busqueda = this.Busqueda.bind(this);
    this.handleSearchChange = this.handleSearchChange.bind(this);
    this.debouncedBusqueda = this.debounce(this.Busqueda, 300); // Debounce de 300ms
  }

  async componentDidMount() {

      this.loadProductos();

 
  this.focusListener = this.props.navigation.addListener('focus', () => {
    this.loadProductos();
  });

    
  
    
  }

loadProductos = async () => {
  try {
    let { data: Productos, error } = await this.supabase
      .from('Productos')
      .select('*');

    if (error) throw error;

    if (Productos !== null) {
      this.setState({ Elementos: Productos });
    }
  } catch (error) {
    console.log('Error cargando productos:', error);
  }
};

  componentWillUnmount() {
  if (this.focusListener) {
    this.focusListener();
  }
}


  async Busqueda() {
    let { data: Productos, error } = await this.supabase
      .from('Productos')
      .select('*')
      .ilike('Nombre', `%${this.state.EBusqueda}%`)
      .limit(50);

    if (Productos !== null) {
      this.setState({ Elementos: Productos });
    } else {
      console.log(error);
    }
  }

  // Función debounce
  debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

 
  handleSearchChange(EBusqueda) {
    this.setState({ EBusqueda }, () => {
      this.debouncedBusqueda(); 
    });
  }

  onRefresh = async () => {
  this.setState({ refrescando: true });

  let { data: Productos, error } = await this.supabase
    .from('Productos')
    .select('*');

  if (Productos !== null) {
    this.setState({ Elementos: Productos });
  } else {
    console.log(error);
  }

  this.setState({ refrescando: false });
};

  render() {
    return (
      <View style={styles.ContenedorPrincipal}>
        <View style={styles.ContenedorGrande}>
          <View style={styles.ContenedorBusqueda}>
            <TextInput 
              style={styles.InputBusqueda} 
              placeholder={'Producto a buscar'} 
              onChangeText={this.handleSearchChange}
              value={this.state.EBusqueda}
            />
            <TouchableOpacity onPress={this.Busqueda}>
              <Image 
                source={require('./Imagenes/lupa.png')}
                style={styles.ImagenLupa} 
              />
            </TouchableOpacity>
          </View>

          <FlatList
            style={styles.Lista}
            data={this.state.Elementos}
            renderItem={({ item }) => (
              <View style={styles.ContenedorProductos}>
                <View style={styles.ContenedorImagenProducto}>
                  <Image 
                    style={styles.ImagenProducto} 
                    source={{ uri: item.Imagen }} 
                  />
                </View>

                <View style={styles.ContenedorSecundario}>
                  <Text style={styles.TextoTitulo}>{item.Nombre}</Text>
                  <Text style={styles.TextoCantidad}>{item.Cantidad} restante(s)</Text>
                  <Text style={styles.TextoPrecio}>{item.Precio}</Text>

                <TouchableOpacity
                onPress={() => 
                this.props.navigation.navigate('Modificaciones', { producto: item })}>
  <View style={styles.BotonDeComprar}>
    <Text style={styles.TextoBoton}>Modificar</Text>
  </View>
</TouchableOpacity>

                </View>
              </View>
            )}
            keyExtractor={item => item.id.toString()}
            initialNumToRender={10}
            maxToRenderPerBatch={10}
            windowSize={21}
            refreshing={this.state.refrescando}
            onRefresh={this.onRefresh} 
          />
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  ContenedorPrincipal: {
    flex: 1,
  },
  ContenedorGrande: {
    flex: 1,
    backgroundColor: 'orange',
  },
  ContenedorBusqueda: {
    paddingTop: 60,
    height: 100,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ImagenLupa: {
    width: 30,
    height: 30,
    bottom: 35,
    left: 70
  },
  Lista: {
    flex: 1,
    marginTop: 20,
  },
  InputBusqueda: {
    borderWidth: 2,
    width: 200,
    padding: 10,
    right: 60,
  },
  ContenedorProductos: {
    backgroundColor: 'white',
    flexDirection: 'row',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  ContenedorImagenProducto: {
    width: 150,
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ImagenProducto: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  ContenedorSecundario: {
    flex: 1,
    justifyContent: 'center',
    paddingLeft: 10,
  },
  TextoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  TextoCantidad: {
    color: 'gray',
  },
  TextoPrecio: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  BotonDeComprar: {
    width: 150,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffae4f',
    borderRadius: 10,
    marginTop: 10,
  },
  TextoBoton: {
    color: 'white',
    fontSize: 16,
  },
});