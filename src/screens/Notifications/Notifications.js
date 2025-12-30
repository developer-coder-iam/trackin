import React, { useState } from 'react'
import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, TextInput, ScrollView, ActivityIndicator } from 'react-native'
import { API_BASE_URL } from '../../ApiBaseSetUp';
import colors from '../../components/Colors'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Notifications = (props) => {

    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [showLoader, setShowLoader] = useState(false);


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
             //   alert('We are facing some technical issues team is looking into it.')
            });
    }



    return (
        <View style={{ flex: 1 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Notifications</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Notifications</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            {/* text box start */}
            {/* text box start */}

            <Text style={{ alignSelf: 'center', marginTop: 50 }}>No any notifications</Text>
        </View>
    )
}

export default Notifications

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

        borderRadius: 8,
        // width:'90%'
    },
})

