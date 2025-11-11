import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { TextInput, Button, IconButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default props => {
  const navigation = useNavigation();
  const [securityPassword, setSecurityPassword] = React.useState(true);
  const [usuario, setUsuario] = useState('');

  const limpar = () => {
    setUsuario('');
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.jpg')} style={styles.imgLogo} />

      <Text style={styles.titulo}>Little friends</Text>

      <View styles={styles.loginArea}>
        <Text style={styles.text}>Login:</Text>

        <TextInput
          placeholder="Digite seu usuário"
          mode="outlined"
          style={styles.txtInput}
          right={<TextInput.Icon icon="close-circle" onPress={limpar} />}
          left={<TextInput.Icon icon="account" />}
          value={usuario}
          onChangeText={text => setUsuario(text)}
        />

        <Text style={styles.text}>Senha:</Text>

        <TextInput
          placeholder="Digite sua senha"
          mode="outlined"
          style={styles.txtInput}
          right={
            <TextInput.Icon
              icon={securityPassword ? 'eye-off' : 'eye'}
              onPress={() => setSecurityPassword(!securityPassword)}
            />
          }
          left={<TextInput.Icon icon="key" />}
          secureTextEntry={securityPassword ? true : false}
        />

        <Text style={styles.txtFgtPsswd}>Esqueceu a senha?</Text>
      </View>

      <Button
        mode="contained-tonal"
        style={styles.btn}
        buttonColor="#62008fff"
        textColor="#fff"
        onPress={() => navigation.navigate('Home')}
      >
        Login
      </Button>

      <Button
        mode="contained-tonal"
        style={styles.btn}
        buttonColor="#02be86ff"
        textColor="#fff"
      >
        Cadastarar-se
      </Button>

      <Text style={{ margin: 10, fontSize: 18 }}>Acesse com</Text>

      <View style={{ flexDirection: 'row' }}>
        <IconButton icon="facebook" size={30} iconColor="blue" />
        <IconButton icon="gmail" size={30} iconColor="red" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginVertical: 20,
  },

  imgLogo: {
    width: 200,
    height: 200,
    borderRadius: 30,
  },

  titulo: {
    fontSize: 30,
    margin: 20,
  },

  text: {
    fontSize: 20,
    marginBottom: 5,
  },

  txtInput: {
    width: 350,
    marginBottom: 15,
  },

  txtFgtPsswd: {
    fontSize: 16,
    marginVertical: 12,
    color: '#62008fff',
  },

  btn: {
    width: 300,
    margin: 10,
  },
});
