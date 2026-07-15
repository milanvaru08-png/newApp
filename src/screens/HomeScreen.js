
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import Header from '../component/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }) => {





    return (
        <SafeAreaView style={styles.container}>

            <Header title="Home" navigation={navigation} onPress={() => navigation.navigate('Store')} lefticon={() => navigation.openDrawer()} icon="menu" righticon={true} />




        </SafeAreaView>
    );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
})
export default HomeScreen;