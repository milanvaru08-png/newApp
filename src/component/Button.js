import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';


const ButtonWrapper = ({ title, onPress, style ,textStyle}) => {
    return (
        <TouchableOpacity onPress={onPress} style={[styles.button, style]} activeOpacity={0.8}>
            <Text style={  textStyle || styles.buttonText }>{title}</Text>
        </TouchableOpacity>
    );
};

export default ButtonWrapper;

const styles = StyleSheet.create({
    button: {
        minHeight: 48,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: '#111827',  
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        textAlign: 'center',
    },
});
