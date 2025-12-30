import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, Platform, BackHandler, ScrollView, ActivityIndicator } from 'react-native'
import colors from '../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../ApiBaseSetUp';
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';


const Profile = (props) => {
    const [data, setData] = useState('')
    const [showLoader, setShowLoader] = useState(false);
    const [profileurl, setProfileurl] = useState('');
    const [loader, setLoader] = useState(false)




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


    const fetchlist = async () => {
        const token = await AsyncStorage.getItem('JWT');
        setLoader(true)

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        axios
            .get(API_BASE_URL + 'user/logout', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setLoader(true)
                    clearstorage()

                }
            })
            .catch(error => {
              // alert('We are facing some technical issues team is looking into it.')
                setLoader(true)

            });
    }





    const clearstorage = () => {
        AsyncStorage.clear()
        props.navigation.navigate('Login')
    }


    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            PressBtnforgetting()
        });
        return focusHandler;
      }, [props]);


    const PressBtnforgetting = async () => {
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        axios
            .get(API_BASE_URL + 'user/get/profile/details', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    setProfileurl(res?.data?.data?.image_asset_url)
                    res?.data?.data?.user_details?.map(datafetch => {
                        setData(datafetch)
                    })

                }
            })

            .catch(error => {
                setShowLoader(false)
            });
    }
    return (
        <View style={{ flex: 1 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Personal Settings</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Personal Settings</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            <View style={{ width: '100%', backgroundColor: '#fff', elevation: 6, height: '56.4%', marginTop: 25 }}>

                <View style={{ flexDirection: "row", justifyContent: "space-between", margin: 25 }}>
                <TouchableOpacity onPress={() => props.navigation.navigate('UpdateProfile')}>

                    <Image
                        style={styles.profileimg}
                        // source={{ uri: profileurl + '/' + data?.ProfileImage }}
                        source={{ uri: data?.ProfileImage == null ? 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' : profileurl + '/' + data?.ProfileImage }}
                    />
                    </TouchableOpacity>

                    <View>
                        <Text style={{ fontSize: 15, color: colors?.black, fontWeight: "bold", marginTop: 22, marginLeft: -25 }}>{data?.name}</Text>
                        <Text style={{ fontSize: 14, color: colors?.blue, marginLeft: -25 }}>{data?.designation}</Text>
                    </View>
                    <TouchableOpacity onPress={() => props.navigation.navigate('UpdateProfile')}>

                    <Image
                        style={styles.endarrow}
                        source={require('../../assets/next.png')}
                    />
                    </TouchableOpacity>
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
                            marginTop: 10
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

                {/* Line>>>>>>>>>> */}
                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: -5 }}>

                </View>
                {/* Line>>>>>>>>>> end */}



                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={() => props.navigation.navigate('Notifications')}>

                    <View>
                        <Image
                            style={styles.backend}
                            source={require('../../assets/next.png')}
                        />
                        <View style={{ flexDirection: 'row', margin: 15, position: "absolute" }}>
                            <Image
                                style={styles.notifications}
                                source={require('../../assets/notification.png')}
                            />

                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Notifications</Text>


                        </View>
                        {/* Line>>>>>>>>>> */}
                        <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', }}>

                        </View>
                        {/* Line>>>>>>>>>> end */}

                    </View>
                </TouchableOpacity>

                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}



                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={() => props.navigation.navigate('Support')}>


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

                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Support</Text>


                        </View>
                        {/* Line>>>>>>>>>> */}
                        <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', }}>

                        </View>
                        {/* Line>>>>>>>>>> end */}

                    </View>
                </TouchableOpacity>


                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}

                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={() => props.navigation.navigate('Account')}>


                    <View>
                        <Image
                            style={styles.backend}
                            source={require('../../assets/next.png')}
                        />
                        <View style={{ flexDirection: 'row', margin: 15, position: "absolute" }}>
                            <Image
                                style={styles.notifications}
                                source={require('../../assets/user.png')}
                            />

                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Account Settings</Text>


                        </View>
                        {/* Line>>>>>>>>>> */}
                        <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', }}>

                        </View>
                        {/* Line>>>>>>>>>> end */}

                    </View>
                </TouchableOpacity>


                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                {/* SECTION 1>>>>>>>>>>>>>>>>>>>>>>>> */}
                <TouchableOpacity onPress={() => props.navigation.navigate('UpdateProfile')}>
                    <View>
                        <Image
                            style={styles.backend}
                            source={require('../../assets/next.png')}
                        />
                        <View style={{ flexDirection: 'row', margin: 15, position: "absolute" }}>
                            <Image
                                style={styles.notifications}
                                source={require('../../assets/updating.png')}
                            />

                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Update Profile</Text>


                        </View>
                        {/* Line>>>>>>>>>> */}
                        <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', }}>

                        </View>
                        {/* Line>>>>>>>>>> end */}

                    </View>
                    
                </TouchableOpacity>
                {
                    loader == true ? 

                    <ActivityIndicator size='large' color="blue" />
                    :

                    <TouchableOpacity onPress={() => fetchlist()}>
                    <View>
                        <Image
                            style={styles.backend}
                            source={require('../../assets/next.png')}
                        />
                        <View style={{ flexDirection: 'row', margin: 15, position: "absolute" }}>
                            <Image
                                style={styles.notifications}
                                source={require('../../assets/logout.png')}
                            />

                            <Text style={{ marginLeft: 20, fontSize: 16, }}>Log Out</Text>


                        </View>
                        <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', }}>

                        </View>

                    </View>
                </TouchableOpacity>

                }

            </View>

            <View style={{ marginTop: 100 }}>
                <Image
                    style={styles.brandimg}
                    source={require('../../assets/BrandLogo.png')}
                />
                <Text style={{ alignSelf: 'center', marginTop: 10, fontWeight: 'bold' }}>App Version:- <Text style={{ color: "green" }} >1.0.0</Text></Text>
            </View>
        </View>
    )
}

export default Profile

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
    profileimg: {
        width: 80,
        height: 80,
        // resizeMode: "contain",
        borderRadius: 100,
        borderWidth: 1,
        borderColor: colors?.blue
    },
    endarrow: {
        height: 30,
        width: 30, resizeMode: "contain",
        tintColor: "#ABB2B9",
        marginTop: 30,
        marginRight: -5
    },
    notifications: {
        width: 27,
        height: 27,
        resizeMode: 'contain'
    },
    backend: {
        width: 25,
        height: 25, resizeMode: "contain",
        tintColor: "#ABB2B9", alignSelf: "flex-end",
        margin: 15


    },
    brandimg: {
        resizeMode: 'contain',
        width: 70,
        height: 70,
        alignSelf: "center"
    }


})
