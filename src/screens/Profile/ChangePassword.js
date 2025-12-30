import React, { useState } from 'react'
import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, TextInput, ScrollView, ActivityIndicator, useColorScheme } from 'react-native'
import { API_BASE_URL } from '../../ApiBaseSetUp';
import colors from '../../components/Colors'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Ionicons from 'react-native-vector-icons/Ionicons';

const ChangePassword = (props) => {
 const isDarkMode = useColorScheme() === 'dark';
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showLoader, setShowLoader] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const PressBtn = async () => {
        if (password == '') {
            alert('Enter New Password')
            return;
        }
        if (confirm == '') {
            alert('Enter Confirm Password')
            return;
        }


        setShowLoader(true)

        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            NewPassword: password,
            ConfirmPassword: confirm
        }
        axios
            .post(API_BASE_URL + 'user/change/password', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    alert(res?.data?.message)
                    props.navigation.navigate('Profile')
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }



    return (
        <View style={{ flex: 1 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Change Password</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Change Password</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            {/* text box start */}


            <ScrollView>
            <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            onChangeText={setPassword}
                            value={password}
                            placeholder="Enter New Password"
                            secureTextEntry={!showPassword}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"}
                        />
                        <TouchableOpacity
                            style={styles.iconContainer}
                            onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                                name={showPassword ? 'eye' : 'eye-off'}
                                size={24}
                                color="blue"
                            />
                        </TouchableOpacity>
                    </View>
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
                            marginTop: -100
                        }}>
                        <View
                            style={{
                                height: 70,
                                width: 70,
                                backgroundColor: '#EBF5FB',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 10
                            }}>
                            <ActivityIndicator color={colors?.blue} size={'large'} />
                        </View>
                    </View>
                )}
                <View style={{ width: '90%', alignSelf: 'center' }}>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            onChangeText={setConfirm}
                            value={confirm}
                            placeholder="Confirm Password"
                            secureTextEntry={!showConfirmPassword}
                            
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"}
                        />
                        <TouchableOpacity
                            style={styles.iconContainer}
                            onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                            <Ionicons
                                name={showConfirmPassword ? 'eye' : 'eye-off'}
                                size={24}
                                // color={isDarkMode ? "#A0A0A0" : "#808080"}
                                color="blue"
                            />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
            {/* text box start end */}
            <TouchableOpacity onPress={PressBtn}>
                <View style={{ width: '90%', height: 50, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                    <Text style={{ color: "#fff", fontSize: 16, alignSelf: 'center', fontWeight: 'bold' }}>Update</Text>

                </View>
            </TouchableOpacity>


        </View>
    )
}

export default ChangePassword

const styles = StyleSheet.create({
    header: {
        backgroundColor: colors?.blue,
        width: '100%',
        height: 60,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        justifyContent: 'center'
    },
    arrowbac: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        position: "absolute",
        marginLeft: 12,
        tintColor: '#fff',
        marginTop: -26

    },
    headerforios: {
        backgroundColor: colors?.blue,
        width: '100%',
        height: 90,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        justifyContent: 'center'
    },
    arrowbacforios: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        position: "absolute",
        marginLeft: 12,
        tintColor: '#fff',
        marginTop: -25

    },
    endarrow: {
        height: 30,
        width: 30, resizeMode: "contain",
        tintColor: "#ABB2B9",
        marginTop: 30,
        marginRight: -5
    },
    input: {
        height: 45,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        fontSize: 18,
        fontWeight: '500',
        color: 'black',
        borderRadius: 8,
        // width:'90%'
    },
    inputContainer: {
        position: 'relative',
        margin: 12,
    },
    iconContainer: {
        position: 'absolute',
        right: 25,
        top: 22,
    },
})
