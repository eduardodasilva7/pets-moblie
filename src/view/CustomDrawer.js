import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";

export default props => {
    return (
        <View style={styles.container}>
            <DrawerContentScrollView {...props}>
                <View >
                    <Image style={styles.logoImg} source={require('../assets/logo.jpg')}/ >
                    <Text style={styles.titulo}>Olá, seu nome</Text>
                    <Text>seunome@gmail.com</Text>
                </View>
                <DrawerItemList {...props} />
            </DrawerContentScrollView>
            <TouchableOpacity style={styles.rodape}>
                <Text style={styles.botao_rodape}>Sair</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    titulo: {
        fontSize: 30,
    },

    logoImg:{
        width: 150,
        height: 150,
        borderRadius: 100,
    },
    rodape:{
        alignItems: "center",
        backgroundColor: "#fa4949ff",
        width: 120,
        height: 40,
        justifyContent: "center",
        borderRadius: 15,
        marginBottom: 15,
    },

    botao_rodape:{
        fontSize: 20,
        color: "#fff",
    }
})