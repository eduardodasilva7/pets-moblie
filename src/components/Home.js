import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { IconButton, Searchbar } from 'react-native-paper';

const information = [
  {
    id: '1',
    name: 'Luna',
    distance: '0.6',
    sex: 'Male',
    age: '3 year',
    breed: 'Husky',
    about:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae, asperiores. Ratione, cupiditate ex? Ut ipsam, repellat quas minima  reiciendis exercitationem laborum, ratione eum neque errorinventore? Consectetur quaerat magnam minima.',
    tags: ['Good with kids', 'Energetic', 'Loyal'],
    price: '820',
    image: require('../assets/dog1.png'),
    describetion: 'Labrador Retriever - Adult - Male',
  },
  {
    id: '2',
    name: 'Aluado',
    distance: '1.1',
    sex: 'Male',
    age: '7 year',
    breed: 'Husky',
    about:
      'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quae, asperiores. Ratione, cupiditate ex? Ut ipsam, repellat quas minima  reiciendis exercitationem laborum, ratione eum neque errorinventore? Consectetur quaerat magnam minima.',
    tags: ['Good with kids', 'Energetic', 'Loyal'],
    price: '920',
    image: require('../assets/dog1.png'),
    describetion: 'Husky siberiano - Adult - Male',
  },
];

export default props => {
  const pet0 = information[0];
  const pet1 = information[1];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.searchSection}>
        <Searchbar style={styles.search} placeholder="Search here..." />
        <IconButton icon="filter-plus-outline" />
      </View>

      <View style={styles.listSection} horizontal={true}>
        <ScrollView horizontal={true}>
          <View style={styles.listItem}>
            <Image
              source={require('../assets/dog.jpg')}
              style={styles.imgListItem}
            />
            <Text style={styles.textListItem}>Dogs</Text>
          </View>
          <View style={styles.listItem}>
            <Image
              source={require('../assets/dog.jpg')}
              style={styles.imgListItem}
            />
            <Text style={styles.textListItem}>Dogs</Text>
          </View>
          <View style={styles.listItem}>
            <Image
              source={require('../assets/dog.jpg')}
              style={styles.imgListItem}
            />
            <Text style={styles.textListItem}>Dogs</Text>
          </View>
          <View style={styles.listItem}>
            <Image
              source={require('../assets/dog.jpg')}
              style={styles.imgListItem}
            />
            <Text style={styles.textListItem}>Dogs</Text>
          </View>
        </ScrollView>
      </View>

      <View style={styles.cardsSection}>
        <ScrollView horizontal={true}>
          <View style={styles.cardItem}>
            <View style={styles.infoPet}>
              <View style={styles.textInfo}>
                <View style={{ marginVertical: 15 }}>
                  <Text style={styles.titleCardItem}>Distance</Text>
                  <Text style={styles.textCardItem}>{pet0.distance} km</Text>
                </View>

                <Text style={styles.titleCardItem}>Tags</Text>
                <Text style={styles.textCardItem}>{pet0.tags[0]}</Text>
                <Text style={styles.textCardItem}>{pet0.tags[2]}</Text>
                <Text style={styles.textCardItem}>{pet0.tags[1]}</Text>
              </View>
              <Image source={pet0.image} style={styles.imgCardItem} />
            </View>

            <View style={styles.buyInfo}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 15,
                }}
              >
                <Text style={styles.buyInfoText}>Pet Name: {pet0.name}</Text>
                <Text style={styles.buyInfoText}>${pet0.price}</Text>
              </View>
              <Text style={{ color: '#999999ff' }}>{pet0.describetion}</Text>
            </View>
          </View>

          <View style={styles.cardItem}>
            <View style={styles.infoPet}>
              <View style={styles.textInfo}>
                <View style={{ marginVertical: 15 }}>
                  <Text style={styles.titleCardItem}>Distance</Text>
                  <Text style={styles.textCardItem}>{pet1.distance} km</Text>
                </View>

                <Text style={styles.titleCardItem}>Tags</Text>
                <Text style={styles.textCardItem}>{pet1.tags[0]}</Text>
                <Text style={styles.textCardItem}>{pet1.tags[2]}</Text>
                <Text style={styles.textCardItem}>{pet1.tags[1]}</Text>
              </View>
              <Image source={pet1.image} style={styles.imgCardItem} />
            </View>

            <View style={styles.buyInfo}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: 15,
                }}
              >
                <Text style={styles.buyInfoText}>Pet Name: {pet1.name}</Text>
                <Text style={styles.buyInfoText}>${pet1.price}</Text>
              </View>
              <Text style={{ color: '#999999ff' }}>{pet1.describetion}</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  searchSection: {
    marginTop: 12,
    flexDirection: 'row',
    paddingHorizontal: 10,
  },

  search: {
    backgroundColor: '#FFF',
    width: 390,
  },

  listSection: {
    flexDirection: 'row',
  },

  listItem: {
    backgroundColor: '#FFF',
    width: 100,
    height: 150,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'space-around',
    margin: 20,
  },

  imgListItem: {
    width: 80,
    height: 80,
    borderRadius: 100,
  },

  textListItem: {
    fontSize: 18,
    paddingBottom: 10,
  },

  cardsSection: {
    height: 700,
  },

  cardItem: {
    borderColor: '#F0C7AE',
    borderWidth: 1,
    width: 340,
    height: 500,
    borderRadius: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    justifyContent: 'space-between',
  },

  infoPet: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  textInfo: {
    flexDirection: 'column',
    marginLeft: 10,
  },

  titleCardItem: {
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'FjallaOne-Regular',
  },

  textCardItem: {
    color: '#999999ff',
    fontSize: 18,
  },

  imgCardItem: {
    width: 200,
    height: 450,
    resizeMode: 'cover',
  },

  buyInfo: {
    padding: 25,
    backgroundColor: '#F0C7AE',
    borderRadius: 20,
    height: 100,
  },

  buyInfoText: {
    fontWeight: 'bold',
    fontSize: 20,
  },
});
