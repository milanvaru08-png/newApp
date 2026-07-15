import React from 'react';
import { View, Text } from 'react-native';
import Header from '../component/Header';
import { SafeAreaView } from 'react-native-safe-area-context';


const BrowseScreen = ({ navigation }) => {
    const parent = navigation.getParent()?.getState?.()?.type;
    const isInDrawer = parent === 'drawer';

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>

            
                {isInDrawer ? (
                    <Header title="Browse" navigation={navigation} icon="menu" lefticon={() => navigation.openDrawer()} />
                ) : (
                    <Header title="Browse" navigation={navigation} icon="arrow-back" lefticon={() => navigation.goBack()} />
                )}

            <Text>Browse Screen</Text>
        </SafeAreaView>
    );
}

export default BrowseScreen;