import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, Platform, BackHandler } from 'react-native'
import colors from '../../components/Colors'
import Modal from "react-native-modal";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_BASE_URL } from '../../ApiBaseSetUp';



const AccountSetting = (props) => {
    const [isModalVisible1, setModalVisible1] = useState(false);


    const activate = () => {
        setModalVisible1(!isModalVisible1)
    }

    function handleBackButtonClick() {
        props.navigation.goBack();
        return true;
    }

    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
        return () => {
            BackHandler.removeEventListener(
                'hardwareBackPress',
                handleBackButtonClick,
            );
        };
    }, []);

    const clearstorage = () => {
        AsyncStorage.clear()
        props.navigation.navigate('Login')
    }





    const deleteuser = async () => {

        const token = await AsyncStorage.getItem('JWT');
        await fetch(API_BASE_URL + 'user/delete/account', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        })
            .then(response => response.json())
            .then(res => {
                if (res?.success == true) {
                    activate()
                    clearstorage()
                    alert(res?.message)
                }
            })
            .catch(error => {
                Toast.show(
                    error.message || 'An error occurred',
                    Toast.BOTTOM,

                );
            });
    };



    return (
        <View style={{ flex: 1 }}>
            <View>
                <Modal isVisible={isModalVisible1}
                    animationType="slide"
                >

                    <View style={{ width: '80%', height: 160, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6, borderWidth: 1, borderColor: 'green', justifyContent: 'center' }}>
                        <Text style={{ alignSelf: 'center', fontSize: 16, fontWeight: '500', letterSpacing: 1, }}>Are you sure delete your account ?</Text>

                        <View style={{ flexDirection: "row", justifyContent: 'space-evenly', marginTop: 35 }}>
                            <TouchableOpacity onPress={activate}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.red, alignSelf: 'center', borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Cancel</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={deleteuser}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, alignSelf: 'center', borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Yes</Text>
                                </View>
                            </TouchableOpacity>

                        </View>


                    </View>
                </Modal>
            </View>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Account Settings</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Account Settings</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }


            <View style={{ width: '100%', backgroundColor: '#fff', elevation: 6, height: '7%', marginTop: 25 }}>

                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={() => props.navigation.navigate('ChangePassword')}>
                    <View>
                        <Image
                            style={styles.backend}
                            source={require('../../assets/next.png')}
                        />
                        <View style={{ flexDirection: 'row', margin: 15, position: "absolute" }}>
                            <Image
                                style={styles.notifications}
                                source={require('../../assets/support.png')}
                            />
                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Change Password</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}

            </View>

            <View style={{ width: '100%', backgroundColor: '#fff', elevation: 6, height: '7%', marginTop: 25 }}>

                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={() => activate()}>
                    <View>
                        <Image
                            style={styles.backend}
                            source={require('../../assets/next.png')}
                        />
                        <View style={{ flexDirection: 'row', margin: 15, position: "absolute" }}>
                            <Image
                                style={styles.notifications}
                                source={require('../../assets/support.png')}
                            />
                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Delete your account</Text>
                        </View>
                    </View>
                </TouchableOpacity>
                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}

            </View>

        </View>
    )
}

export default AccountSetting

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
    notifications: {
        width: 26,
        height: 26,
        resizeMode: 'contain'
    },
    backend: {
        width: 25,
        height: 25, resizeMode: "contain",
        tintColor: "#ABB2B9", alignSelf: "flex-end",
        margin: 15


    }


})
