import React, { useEffect } from 'react';
import {
    View,
    StatusBar,
    ImageBackground,
    StyleSheet, Alert,
  Platform,
  PermissionsAndroid,
  Linking,
} from 'react-native';
import colors from '../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  check,
  request,
  RESULTS,
  PERMISSIONS,
  openSettings,
} from 'react-native-permissions';

const Splash = (props) => {


useEffect(() => {
  const checkPermission = async () => {
    try {
      // 🔹 ANDROID
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message:
              'This app requires location access to function properly.',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          proceedToNextScreen();
        } else {
          Alert.alert(
            'Permission Required',
            'Please enable location permission from settings.',
            [
              {
                text: 'Open Settings',
                onPress: () => Linking.openSettings(),
              },
            ],
            { cancelable: false }
          );
        }
        return;
      }

      // 🔹 IOS
      if (Platform.OS === 'ios') {
        const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

        // ✅ Already granted
        if (status === RESULTS.GRANTED) {
          proceedToNextScreen();
          return;
        }

        // 🟡 Request permission
        if (status === RESULTS.DENIED || status === RESULTS.LIMITED) {
          const result = await request(
            PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          );

          if (result === RESULTS.GRANTED) {
            proceedToNextScreen();
          }
          return;
        }

        // 🔴 Permanently blocked
        if (status === RESULTS.BLOCKED) {
          Alert.alert(
            'Location Permission Required',
            'Please enable location access from Settings to continue.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: openSettings },
            ],
            { cancelable: false }
          );
        }
      }
    } catch (err) {
      console.warn('Permission error:', err);
    }
  };

  checkPermission();
}, []);


    const proceedToNextScreen = () => {
        setTimeout(async () => {
            const JWT = await AsyncStorage.getItem('JWT');
            if (JWT == null) {
                props.navigation.navigate('Onboarding1');
                return;
            }
            if (JWT !== null) {
                props.navigation.navigate('TabNavigator');
                return;
            }
        }, 3000);
    };

    return (
        <>
            <StatusBar barStyle="dark-content" backgroundColor={colors?.blue} />
            <View style={{ justifyContent: 'center', flex: 1 }}>
                <ImageBackground
                    style={styles.image}
                    source={require('../../assets/Splash.png')}
                />
            </View>
        </>
    );
};

export default Splash;

const styles = StyleSheet.create({
    image: {
        width: '100%',
        height: '110%',
        position: 'absolute',
    },
});
