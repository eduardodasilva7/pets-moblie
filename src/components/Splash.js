import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default props => {
  const navigation = useNavigation();

  var i = 0;

  if (i < 1) {
    useEffect(() => {
      setTimeout(() => {
        navigation.navigate('Login');
      }, 2000);
      i++;
    });
  }
  return (
    <View style={styles.container}>
      <View style={styles.textos}>
        <Text style={styles.titulo}>Find Your Best</Text>
        <Text style={styles.tituloC}>Companion</Text>
        <Text style={styles.titulo}>Whit Us</Text>
      </View>

      <View style={styles.imagem_botao}>
        <Image source={require('../assets/splash.png')} style={styles.img} />
        <TouchableOpacity
          style={styles.rodape}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.botao_splash}>Entrar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },

  textos: {
    margin: 15,
  },

  titulo: {
    fontSize: 40,
    fontFamily: 'FjallaOne-Regular',
    fontWeight: 'bold',
  },
  tituloC: {
    fontSize: 40,
    fontFamily: 'FjallaOne-Regular',
    color: '#FF6F61',
  },

  rodape: {
    backgroundColor: '#FF6F61',
    width: 380,
    height: 40,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },

  botao_splash: {
    color: '#FFF',
    fontSize: 20,
  },

  imagem_botao: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  img: {
    width: 400,
    height: 500,
    marginVertical: 20,
  },
});
