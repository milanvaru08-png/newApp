import { View, StyleSheet } from 'react-native';
import Header from '../component/Header';
import ButtonWrapper from '../component/Button';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const FamilyScreen = ({ navigation, route }) => {
    
     const parent = navigation.getParent()?.getState?.()?.type;
    const isInDrawer = parent === 'drawer';

    return (
        <SafeAreaView style={styles.container}>
            {isInDrawer ? (
                <Header title="Family" navigation={navigation} icon="menu" lefticon={() => navigation.openDrawer()} />
            ) : (
                <Header title="Family" navigation={navigation} icon="arrow-back" lefticon={() => navigation.goBack()} />
            )}

           
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
});

export default FamilyScreen;