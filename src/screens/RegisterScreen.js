import React, { useState } from 'react'
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import TextInputWraper from '../component/TextInput'
import ButtonWrapper from '../component/Button'
import {
    useNavigation,
} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@react-native-vector-icons/ionicons';


const RegisterScreen = () => {
    const [name, SetName] = useState('');
    const [email, SetEmail] = useState('');
    const [password, SetPassword] = useState('');
    const [confirmPassword, SetConfirmPassword] = useState('');
    const navigation = useNavigation();
    const [loading, setLoading] = useState(false);
    const [nameError, setNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    const handleRegister = async () => {
        if (name === '') {
            setNameError('Please enter your name');
            
        } else if (!/^[a-zA-Z0-9_]{3,}$/.test(name)) {
            setNameError('Name must be at least 3 characters long and can only contain letters, numbers, and underscores');
            
        } else {
            setNameError('');
        }


        if (email === '') {
            setEmailError('Please enter your email');
            
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailError('Please enter a valid email address');
            
        } else {
            setEmailError('');
        }

        let pass = true;
        const isPasswordValid = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(password);
        const isConfirmPasswordValid = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/.test(confirmPassword);

        if (password === '' ) {
            setPasswordError('Please enter your password'); 
            setConfirmPasswordError('Please enter confirm your password');
            return;

        } else if (!isPasswordValid) {
            setPasswordError('Password must contain at least one uppercase letter and one special character and be between 8 to 20 characters long');
            pass = false;
            setConfirmPasswordError('');
            return;
        } else {

            setPasswordError('');
        }


        if (confirmPassword === '') {
            setConfirmPasswordError('Please enter confirm your password');
            return;
        } else if (!isConfirmPasswordValid) {
            setConfirmPasswordError('Confirm Password must contain at least one uppercase letter and one special character and be between 8 to 20 characters long');
            return;
        }
        else if (pass && password !== confirmPassword) {
            setPasswordError('Passwords do not match');
            setConfirmPasswordError('Passwords do not match');
            return;
        }

       
        else {
            setConfirmPasswordError('');
        }





        



        





            try {
                setLoading(true);
                await AsyncStorage.setItem('name', name);
                await AsyncStorage.setItem('email', email);
                await AsyncStorage.setItem('password', password);

            }
            catch (error) {
                console.log('Error saving data to AsyncStorage:', error);
            }
            finally {
                setLoading(false);
            }

            // navigation.navigate('Login', { name: "Darshan", email: "abc@gmail.com", password: "Secure1!" });
            navigation.replace('Login', { name, email, password });
            SetName('');
            SetEmail('');
            SetPassword('');
            SetConfirmPassword('');
        }

        return (
            <SafeAreaView style={styles.container}>

                <ScrollView contentContainerStyle={styles.scrollContent}>

                    <View style={styles.formContainer}>



                        <Text style={styles.title}>Register</Text>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Name</Text>
                            <TextInputWraper placeholder="Enter Username here..." style={styles.input} value={name} onChangeText={SetName} error={nameError} />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <TextInputWraper placeholder="Enter Email Here...." style={styles.input} value={email} onChangeText={SetEmail} error={emailError} />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Password</Text>
                            <TextInputWraper placeholder="Enter Password here..." style={styles.input} value={password} onChangeText={SetPassword} error={passwordError} secureTextEntry={showPassword} />
                                                <Ionicons name={showPassword ? 'eye' : 'eye-off'} size={20} color="#000" style={{ position: 'absolute', right: 10, top:40 }} onPress={() => setShowPassword(!showPassword)} />
                            
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Confirm Password</Text>
                            <TextInputWraper placeholder="Enter Confirm Password here..." style={styles.input} value={confirmPassword} onChangeText={SetConfirmPassword} error={confirmPasswordError} secureTextEntry={showConfirmPassword} />
                                                <Ionicons name={showConfirmPassword ? 'eye' : 'eye-off'} size={20} color="#000" style={{ position: 'absolute', right: 10, top:40 }} onPress={() => setShowConfirmPassword(!showConfirmPassword)} />
                            

                        </View>

                        <ButtonWrapper title="Register" onPress={handleRegister} style={styles.button} />
                        <ButtonWrapper title="Login" onPress={() => navigation.replace('Login')} style={styles.button} />

                        <ActivityIndicator size="large" color="#0000ff" animating={loading} />

                    </View>





                </ScrollView>
            </SafeAreaView>
        )
    }


    const styles = StyleSheet.create({
        container: {
            flex: 1,
        },
        scrollContent: {
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 20,
        },
        formContainer: {
            width: '80%',
        },
        inputGroup: {
            marginBottom: 4,
        },
        label: {
            fontSize: 18,
            marginBottom: 6
        },
        title: {
            fontSize: 24,
            fontWeight: 'bold',
            marginBottom: 12,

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
        }
    })

    export default RegisterScreen;