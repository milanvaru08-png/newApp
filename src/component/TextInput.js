import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';


const TextInputWraper = ({ value, onChangeText, placeholder, style, error,keyboardType, icon,...rest }) => {
  return (
    <View style={styles.fieldContainer}>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={'#0f0e0e'}
        style={style}
        keyboardType={keyboardType}
        
        {...rest}
      />
      {icon && (
        <Ionicons name={icon} size={20} color="#000" style={{ position: 'absolute', right: 10, top: 12 }} />
      )}

      <Text style={styles.errorText}>{error || ' '}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fieldContainer: {
    width: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    minHeight: 18,
    marginTop: 4,
    marginBottom: 2,
  },
});

export default TextInputWraper;