
import React, {useState,useEffect} from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import TextInputWraper from '../component/TextInput';
import ButtonWrapper from '../component/Button';
import { Ionicons } from '@react-native-vector-icons/ionicons';


import {
    useNavigation,
} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ route }) => {
    const navigation = useNavigation();

    const [useremail, setUserEmail] = useState('don@gmail.com');
    const [userpassword, setUserPassword] = useState('Don@1234');
   
    const [loading, setLoading] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [showPassword, setShowPassword] = useState(false);



    
    


    const handleLogin = async () => {


    const f=await AsyncStorage.getItem('flag');
    if( f=='true'){
        navigation.replace('Drawer');
    }else{

      try {
            setLoading(true);
            const name = await AsyncStorage.getItem('name'); 
            const storedEmail = await AsyncStorage.getItem('email');
            const storedPassword = await AsyncStorage.getItem('password');
                const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(useremail);
             if (useremail === '') {
                setEmailError('Please enter your email');
                return;
            } else if (!isEmailValid) {
                setEmailError('Please enter a valid email address');
                return;
            } else {
                setEmailError('');
            }

            const isPasswordValid = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(userpassword);

            

            if (userpassword === '') {
                setPasswordError('Please enter your password');
                return;
            } else if (!isPasswordValid) {
                setPasswordError('Password must contain at least one uppercase letter and one special character and be between 8 to 20 characters long');
                return;
            } else {
                setPasswordError('');
            }

            if (useremail !== storedEmail || userpassword !== storedPassword) {

                setEmailError('Invalid email or password');
                setPasswordError('Invalid email or password');
                return;
            }
            else {
                setEmailError('');
                setPasswordError('');
            }


            navigation.replace('Drawer', {
                screen: 'Tabs',
                params: {
                    screen: 'Home',
                    params: { name },
                },
            });
            await AsyncStorage.setItem('flag', 'true');
        
        
        }
            catch (error) {
                console.error('Error retrieving data from AsyncStorage:', error);
            }
            finally {
                setLoading(false);
            }

      
        
        }
    }


    return (

        <View style={styles.container}>
            <View style={styles.formContainer}>


                <Text style={styles.welcomeText}>Welcome to App</Text>

                {/* <Text style={styles.title}>Login</Text> */}

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Email</Text>
                    <TextInputWraper placeholder="Enter Email here..." style={styles.input} value={useremail} onChangeText={setUserEmail} error={emailError} />
                </View>

                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Password</Text>
                    <TextInputWraper placeholder="Enter Password here..." secureTextEntry={!showPassword} style={styles.input} value={userpassword} onChangeText={setUserPassword} error={passwordError}  onPress={() => setShowPassword(!showPassword)} />
                    <Ionicons name={showPassword ? 'eye' : 'eye-off'} size={20} color="#000" style={{ position: 'absolute', right: 10, top:40 }} onPress={() => setShowPassword(!showPassword)} />
                </View>

                <ButtonWrapper title="Login" onPress={() => handleLogin()} style={styles.button} />
                    

                <ButtonWrapper title="Register" onPress={() => navigation.navigate('Register')} style={styles.button} />


                <ActivityIndicator size="large" color="#0000ff" animating={loading} />

            </View>


        </View>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    formContainer: {
        width: '80%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,

    },
    inputGroup: {
        marginBottom: 4,
    },
    label: {
        fontSize: 18,
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderColor: '#151212',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 6,

    },
    button: {

        marginVertical: 10,
        backgroundColor: '#141618',
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 60,
        textAlign: 'center',
    },

})
export default LoginScreen

