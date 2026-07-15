
import React from 'react';
import { View, Text,StyleSheet } from 'react-native';
import Header from '../component/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import ButtonWrapper from '../component/Button';
import AsyncStorage from '@react-native-async-storage/async-storage';

const StoreScreen =  ({ navigation }) => {

    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');


    React.useEffect(() => {
        const fetchUserData = async () => {
            try {
                const username = await AsyncStorage.getItem('name');
                const useremail = await AsyncStorage.getItem('email');
                if (username) {
                    setName(username);
                }
                if (useremail) {
                    setEmail(useremail);
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        };

        fetchUserData();
    }
, []);


 const parent = navigation.getParent()?.getState?.()?.type;
    const isInDrawer = parent === 'drawer';

   


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            {isInDrawer ? (
                <Header title="Store" navigation={navigation} icon="menu" lefticon={() => navigation.openDrawer()} />
            ) : (
                <Header title="Store" navigation={navigation} icon="arrow-back" lefticon={() => navigation.goBack()} />
            )}


            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>

                <Text style={styles.profile}>{name[0]}</Text>
                <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Welcome to the Store, {name}!</Text>
                <Text style={{ fontSize: 18, marginBottom: 20 }}>Email: {email}</Text>
            </View>




        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
     button: {
        margin: 10,
        backgroundColor: '#141618',
        
    },
    profile: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#141618',
        color: '#fff',
        fontSize: 40,
        fontWeight: 'bold',
        textAlign: 'center',
        lineHeight: 100,
        marginBottom: 20,
    },
});

export default StoreScreen;