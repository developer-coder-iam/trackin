import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, PermissionsAndroid, Platform , Alert, BackHandler, Linking, useColorScheme} from 'react-native'
import colors from '../../components/Colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { API_BASE_URL } from '../../ApiBaseSetUp';
import axios from 'axios';
import Geolocation from '@react-native-community/geolocation';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  check,
  request,
  RESULTS,
  PERMISSIONS,
  openSettings,
} from 'react-native-permissions'

const Login = (props) => {
  const isDarkMode = useColorScheme() === 'dark';
    const [emailmob, setEmailmob] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    //GPS ENABLED FEATURES>>>>>>START

    const checkLocationPermission = async () => {
 
  // 🔹 IOS
  if (Platform.OS === 'ios') {
    try {
      const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

      // ✅ Already granted
      if (status === RESULTS.GRANTED) {
        return true;
      }

      // 🟡 Ask permission first time or after denial
      if (status === RESULTS.DENIED || status === RESULTS.LIMITED) {
        const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        return result === RESULTS.GRANTED;
      }

      // 🔴 Permanently blocked
      if (status === RESULTS.BLOCKED) {
        Alert.alert(
          'Location Permission Required',
          'Please enable location permission from Settings to continue.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: openSettings },
          ],
          { cancelable: false }
        );
        return false;
      }

      return false;
    } catch (err) {
      console.warn('iOS permission error:', err);
      return false;
    }
  }

  return false;
     };

    
      const getCurrentLocationIOS = () => {
  return new Promise((resolve) => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        resolve(true);
      },
      error => {
        // iOS-specific handling
        Alert.alert(
          'Location Error',
          'Unable to fetch location. Please check Location Services and app permissions.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: openSettings },
          ]
        );
        resolve(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 10000,
      }
    );
  });
};

    
      const requestLocationIOS = async () => {
  if (Platform.OS !== 'ios') return;

  const hasPermission = await checkLocationPermission();
  if (!hasPermission) return;

  await getCurrentLocationIOS();
};

// useEffect(() => {
//   requestLocationIOS();
// }, []);

    
      useEffect(() => {
        const backAction = () => {
          Alert.alert(
            'Exit App',
            'Are you sure you want to exit?',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Exit', onPress: () => BackHandler.exitApp() },
            ],
            { cancelable: false }
          );
          return true;
        };
    
        const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
        return () => backHandler.remove();
      }, []);



    //GPS ENABLED FEATURES>>>>>END


    const sendOTP = () => {


        if (emailmob == '') {
            alert('Please enter email or mobile number !')
            return;
        }
        if (password == '') {
            alert('Please enter Password !')
            return;
        }

        setShowLoader(true)

        const body = {
            email: emailmob,
            password: password
        }
        axios
            .post(API_BASE_URL + 'user/login', body)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    AsyncStorage.setItem('JWT', res?.data?.data?.token);
                    AsyncStorage.setItem('role', JSON.stringify(res?.data?.data?.role));
                    props.navigation.navigate('TabNavigator')
                    alert(res?.data?.message)
                } else {
                    setShowLoader(false)
                    alert('Please enter a valid email or password.')
                }
            })

            .catch(error => {
                setShowLoader(false)
                alert(error)
            });
    }


    return (
        <View style={{ flex: 1 }}>
            <ScrollView>
                <TouchableOpacity onPress={() => props.navigation.navigate('Onboarding3')}>
                    <Image
                        style={styles.arrowback}
                        source={require('../../assets/back.png')}
                    />
                </TouchableOpacity>

                <View>
                    <Image
                        style={styles.brandimg}
                        source={require('../../assets/BrandLogo.png')}
                    />
                </View>

                {showLoader && (
                    <View
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            justifyContent: 'center',
                            alignItems: 'center',
                            //  marginTop: -100
                        }}>
                        <View
                            style={{
                                height: 70,
                                width: 70,
                                // backgroundColor: '#EBF5FB',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 10
                            }}>
                            <ActivityIndicator color={colors?.blue} size={'large'} />
                        </View>
                    </View>
                )}


                <View style={{ marginTop: 30 }}>
                    <Text style={{ alignSelf: 'center', fontSize: 25, letterSpacing: 2 }}>Welcome Back</Text>
                    <Text style={{ alignSelf: 'center', fontSize: 25, letterSpacing: 2, fontWeight: '500', color: '#000', letterSpacing: 2, marginTop: 12 }}>Login to Continue</Text>
                </View>

                <View>

                    <TextInput
                        style={styles.textinput}
                        onChangeText={setEmailmob}
                        value={emailmob}
                        autoCapitalize="none"
                        placeholder="Email or Phone Number"
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                    />

                </View>


                <View style={{ borderWidth: 1, height: 55, width: '95%', alignSelf: 'center', borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                    <TextInput
                        style={styles.textinputpassword}
                        onChangeText={setPassword}
                        value={password}
                        autoCapitalize="none"
                        secureTextEntry={showPassword ? false : true}
                        placeholder="Password"
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                    />


                    <View style={styles.eye}>
                        <TouchableOpacity onPress={togglePasswordVisibility}>
                            <Ionicons
                                name={showPassword ? 'eye' : 'eye-off'}
                                size={24}
                                color="blue"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* button added>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={sendOTP}>
                    {/* <TouchableOpacity onPress={() => props.navigation.navigate('TabNavigator')}> */}
                    <View style={styles.btnbackground}>
                        <Text style={
                            styles.next
                        }>Log In</Text>
                    </View>
                </TouchableOpacity>

                {/* <View style={{flexDirection:'row', alignSelf:'center'}}>
                        <Text style={{...styles.fp, color:'grey'}}>Don't have an account create here ?</Text>
                        <TouchableOpacity onPress={() => props.navigation.navigate('RegisterAccount')}>
                        <Text style={{...styles.fp, left:10, fontWeight:'bold'}}>Click here</Text>
                        </TouchableOpacity>

                    </View> */}
                {/* button added>>>>>>>>>>>>>>> */}



            </ScrollView>
        </View>
    )
}

export default Login

const styles = StyleSheet.create({
    arrowback: {
        resizeMode: 'contain',
        width: 40,
        height: 40,
        tintColor: colors?.blue,
        margin: 10,
        marginTop: 30
    },
    brandimg: {
        resizeMode: 'contain',
        width: 120,
        height: 120,
        alignSelf: 'center'

    },

    textinput: {
        height: 55,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        borderRadius: 16,
        fontSize: 18,
        marginTop: 40

    },
    eye: {
        alignSelf: "flex-end",
        justifyContent: 'center',
        alignSelf: 'center', marginRight: 10
    },

    textinputpassword: {
        height: 55,
        margin: 12,
        // borderWidth: 1,
        // padding: 10,
        borderRadius: 16,
        fontSize: 18,
        alignSelf: 'center',
        color: 'black',

    },
    next: {
        fontSize: 16,
        color: colors?.white,
        fontWeight: "bold",

        alignSelf: "center",

    },
    btnbackground: {
        width: '94%',
        height: 50,
        backgroundColor: colors?.blue,
        alignSelf: "center",
        borderRadius: 12,
        marginTop: 40,
        justifyContent: "center"
    },
    fp: {

        alignSelf: 'center',
        marginTop: 20,
        color: colors?.blue

    },



})

