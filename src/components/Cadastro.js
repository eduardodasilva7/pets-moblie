import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default props => {
  const navigation = useNavigation();
  const [securityPassword, setSecurityPassword] = React.useState(true);
  const [usuario, setUsuario] = useState('');
  const [securityPasswordRepeat, setSecurityPasswordRepeat] =
    React.useState(true);
  const [email, setEmail] = useState('');

  const limparUsu = () => {
    setUsuario('');
  };
  const limparEmail = () => {
    setEmail('');
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.jpg')} style={styles.imgLogo} />
      <Text style={styles.titulo}>Little friends</Text>
      <View styles={styles.cadastroArea}>
        <Text style={styles.text}>Cadastro:</Text>
        <TextInput
          placeholder="Digite seu email"
          mode="outlined"
          style={styles.txtInput}
          right={<TextInput.Icon icon="close-circle" onPress={limparEmail} />}
          left={<TextInput.Icon icon="email-outline" />}
          value={email}
          onChangeText={text => setEmail(text)}
        />
        <Text style={styles.text}>Usuario:</Text>
        <TextInput
          placeholder="Digite um nome para usuario"
          mode="outlined"
          style={styles.txtInput}
          right={<TextInput.Icon icon="close-circle" onPress={limparUsu} />}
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
        <Text style={styles.text}>Repetir Senha:</Text>
        <TextInput
          placeholder="Digite sua senha novamente"
          mode="outlined"
          style={styles.txtInput}
          right={
            <TextInput.Icon
              icon={securityPasswordRepeat ? 'eye-off' : 'eye'}
              onPress={() => setSecurityPasswordRepeat(!securityPasswordRepeat)}
            />
          }
          left={<TextInput.Icon icon="key" />}
          secureTextEntry={securityPasswordRepeat ? true : false}
        />
      </View>
      <Button
        mode="contained-tonal"
        style={styles.btn}
        buttonColor="#62008fff"
        textColor="#fff"
        onPress={() => navigation.navigate('Login')}
      >
        Cadastarar
      </Button>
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
