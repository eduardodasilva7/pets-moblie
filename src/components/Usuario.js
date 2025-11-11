import React from 'react';
import { Text, StyleSheet, View, Image } from 'react-native';
import { TextInput, IconButton } from 'react-native-paper';

export default props => {
  return (
    <View style={style.container}>
      <View style={style.userImg}>
        <Image source={require('../assets/usuario.png')} style={style.img} />
        <IconButton icon="pencil" style={style.editIcon} />
      </View>
      <View style={style.userArea}>
        <View style={style.userInfo}>
          <Text style={style.userInfoName}>Guilher Ramirez</Text>
          <Text style={style.userInfoProf}>Contador</Text>
        </View>
        <View style={style.userForm}>
          <Text style={style.userFormTitle}>Sobre</Text>
          <Text style={style.userFormInput}>Endereço: </Text>
          <TextInput
            mode="outlined"
            placeholder="Rua lorem 215"
            disabled="true"
          />
          <Text style={style.userFormInput}>Número: </Text>
          <TextInput
            mode="outlined"
            placeholder="(11) 99999-9999"
            disabled="true"
          />
          <Text style={style.userFormInput}>Renda: </Text>
          <TextInput mode="outlined" placeholder="R$2.300" disabled="true" />
        </View>
      </View>
    </View>
  );
};
const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFBB01',
    // justifyContent: 'flex-end',
    alignItems: 'center',
  },

  userArea: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -40,
    // flexDirection: 'column',
    // justifyContent: 'flex-end',
    padding: 20,
    flex: 1,
    paddingTop: 70,
  },

  userImg: {
    // flexDirection: 'row',
    // alignItems: 'flex-end',
    // justifyContent: 'center',
    // bottom: 450,
    // left: '37%',
    // position: 'absolute',
    marginTop: 40,
    alignItems: 'center',
    position: 'relative',
    zIndex: 1,
  },

  img: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    left: 150,
  },

  userInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },

  userInfoName: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  userInfoProf: {
    fontSize: 16,
    color: 'gray',
  },

  userForm: {
    marginHorizontal: 25,
  },

  userFormTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginVertical: 10,
  },

  userFormInput: {
    marginTop: 10,
    fontSize: 16,
  },
});
