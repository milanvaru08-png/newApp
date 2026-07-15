
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
function App(){

  const [initialRouteName, setInitialRouteName] = React.useState('Login');
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    const loadAuthState = async () => {
      try {
        const flag = await AsyncStorage.getItem('flag');
        setInitialRouteName(flag === 'true' || flag === '1' ? 'Drawer' : 'Login');
      } catch (error) {
        console.error('Error reading auth flag:', error);
        setInitialRouteName('Login');
      } finally {
        setIsReady(true);
      }
    };

    loadAuthState();
  }, []);

  console.log("App is running")
  // console.log()
  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return(
  <NavigationContainer>
    <AppNavigator initialRouteName={initialRouteName}/>
  </NavigationContainer>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App;