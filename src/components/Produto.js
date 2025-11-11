import React from 'react';
import { Text, View, Image, StyleSheet } from 'react-native';
import { IconButton, Button } from 'react-native-paper';

const Information = [
  {
    id: '1',
    name: 'Luna',
    distance: '0.9',
    sex: 'Male',
    age: '3 year',
    breed: 'Husky',
    about:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae, asperiores. Ratione, cupiditate ex? Ut ipsam, repellat quas minima  reiciendis exercitationem laborum, ratione eum neque errorinventore? Consectetur quaerat magnam minima.',
  },
];

export default props => {
  const pet0 = Information[0];

  return (
    <View style={styles.produtoArea}>
      <Image
        source={require('../assets/husky_g.jpg')}
        style={styles.imgProduto}
      />

      <View style={styles.informationArea}>
        <Text style={styles.informationTitle}>Pet name: {pet0.name} </Text>

        <View>
          <Text style={styles.informationSubTitle}>
            Distance {pet0.distance} km nearby
          </Text>
        </View>

        <View style={styles.cardsInformation}>
          <View style={styles.cardInformationP}>
            <Text style={styles.cardInformationTitle}>{pet0.sex}</Text>
            <Text style={styles.cardInformationText}>Sex</Text>
          </View>
          <View style={styles.cardInformationY}>
            <Text style={styles.cardInformationTitle}>{pet0.age}</Text>
            <Text style={styles.cardInformationText}>Age</Text>
          </View>
          <View style={styles.cardInformationG}>
            <Text style={styles.cardInformationTitle}>{pet0.breed}</Text>
            <Text style={styles.cardInformationText}>Breed</Text>
          </View>
        </View>

        <View style={styles.aboutArea}>
          <Text style={styles.aboutTitle}>About Luna</Text>
          <Text style={styles.aboutText}>{pet0.about}</Text>
        </View>

        <View style={styles.navButtons}>
          <View style={{ flexDirection: 'row' }}>
            <IconButton
              icon="phone"
              style={styles.iconNav}
              iconColor="white"
              size={25}
            />
            <IconButton
              icon="card-bulleted-outline"
              style={styles.iconNav}
              iconColor="white"
              size={25}
            />
          </View>
          <Button style={styles.buttonNav}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <IconButton
                icon="dog"
                iconColor="white"
                size={25}
                style={styles.iconNav}
              />
              <Text style={styles.textNav}>I Want Her</Text>
            </View>
          </Button>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  produtoArea: {
    flex: 1,
    backgroundColor: '#49759A',
  },

  imgProduto: {
    width: '100%',
    height: 400,
    resizeMode: 'contain',
  },

  informationArea: {
    backgroundColor: '#fff',
    borderRadius: 30,
    padding: 15,
    height: 500,
  },

  informationTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },

  informationSubTitle: {
    fontSize: 16,
    color: '#999999ff',
    marginBottom: 20,
  },

  cardsInformation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },

  cardInformationP: {
    backgroundColor: '#E5DAFF',
    height: 100,
    width: 120,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardInformationY: {
    backgroundColor: '#FFF1BF',
    height: 100,
    width: 120,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardInformationG: {
    backgroundColor: '#D3EFDC',
    height: 100,
    width: 120,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardInformationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  cardInformationText: {
    fontSize: 14,
    color: '#999999ff',
  },

  aboutArea: {
    borderColor: '#999999ff',
    borderWidth: 2,
    borderStyle: 'dashed',
    width: 410,
    height: 150,
    borderRadius: 10,
  },

  aboutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 10,
  },

  aboutText: {
    fontSize: 14,
    color: '#999999ff',
    margin: 10,
  },

  navButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  buttonNav: {
    backgroundColor: '#FBAB4B',
    height: 50,
    width: 170,
    alignSelf: 'center',
    margin: 10,
  },

  iconNav: {
    backgroundColor: 'black',

    justifyContent: 'center',
  },

  textNav: {
    color: 'white',
    marginHorizontal: 12,
  },
});
