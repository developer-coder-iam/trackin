import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, TextInput, ScrollView, ActivityIndicator, useColorScheme } from 'react-native'
import { API_BASE_URL } from '../../ApiBaseSetUp';
import colors from '../../components/Colors'
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Modal from 'react-native-modal';
import ImagePicker from 'react-native-image-crop-picker';
import { useIsFocused } from '@react-navigation/native';
import { err } from 'react-native-svg/lib/typescript/xml';


const UpdateProfile = (props) => {
const isDarkMode = useColorScheme() === 'dark';
    const [name, setName] = useState(data?.name);
    const [email, setEmail] = useState(data?.email);
    const [phone, setPhone] = useState(data?.phone);
    const [showLoader, setShowLoader] = useState(false);
    const [image, setImage] = useState('https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg');
    const [data, setData] = useState([]);
    const [isModalVisiblebeneficial, setModalVisiblebeneficial] = useState(false);

    const [profileurl, setProfileurl] = useState('');


    const ModalOpen = () => {
        setModalVisiblebeneficial(!isModalVisiblebeneficial)

    }

    // useEffect(() => {

    // }, [isCalled])


    const PressBtn = async () => {

        if (name == '') {
            alert('Please enter name.')
            return;
        }
        if (email == '') {
            alert('Please enter email.')
            return;
        }
        if (phone == '') {
            alert('Please enter phone.')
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
            name: name == undefined ? data?.name : name,
            email: email == undefined ? data?.email : email,
            phone: phone == undefined ? data?.phone : phone
        }
        
        axios
            .post(API_BASE_URL + 'user/profile/update', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    ProfileUpdate()
                    setShowLoader(false)
                    alert(res?.data?.message)
                    props.navigation.navigate('Profile')
                }
            })

            .catch(error => {
                setShowLoader(false)
            });
    }




    const Pifromcam = () => {
        ImagePicker.openCamera({
            width: 300,
            height: 400,
            cropping: true,
            includeBase64: true,
        }).then(image => {
            ProfileUpdate(`data:${image.mime};base64,${image.data}`)
            setImage(image?.path)
            ModalOpen()
        });
    }



    const PifromGal = () => {
        ImagePicker.openPicker({
            width: 300,
            height: 400,
            cropping: true,
            includeBase64: true,
        }).then(image => {
            ProfileUpdate(`data:${image.mime};base64,${image.data}`)
            setImage(image?.path)
            ModalOpen()
        });
    };


    // const hitlate = () => {
    //     ProfileUpdate()
    // }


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
                //alert(error)
            });
    }
    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            PressBtnforgetting()
        });
        return focusHandler;
    }, [props]);


    const ProfileUpdate = async (indx) => {


        //setShowLoader(true)

        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            profile_image: indx,
        }
        axios
            .post(API_BASE_URL + 'user/upload/profile/image', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert(error)

            });
    }





    return (
        <View style={{ flex: 1 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Update Profile</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Update Profile</Text>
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

                {/* profile picture */}
                <View style={{ marginTop: 30 }}>
                    {
                        image !== 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' ?
                            <Image
                                style={styles.profileimg}
                                // source={{ uri: data?.ProfileImage == null ? image : profileurl + '/' + data?.ProfileImage }}
                                source={{ uri: image }}
                            />
                            :
                            <Image
                                style={styles.profileimg}
                                source={{ uri: data?.ProfileImage == null ? image : profileurl + '/' + data?.ProfileImage }}
                            />

                    }


                    <TouchableOpacity onPress={ModalOpen}>
                        <Image
                            style={styles.uploadimg}
                            source={require('../../assets/photo-camera.png')}
                        />

                    </TouchableOpacity>
                </View>


                {/* modal added  */}

                <View>
                    <Modal isVisible={isModalVisiblebeneficial}
                        animationType="slide"
                    >
                        <View style={{ width: '80%', height: 200, backgroundColor: "#fff", alignSelf: "center", borderRadius: 10, justifyContent: 'center' }}>
                            <TouchableOpacity onPress={Pifromcam}>
                                <View style={{ width: 180, height: 40, backgroundColor: "green", alignSelf: 'center', borderRadius: 10, justifyContent: 'center' }}>
                                    <Text style={{ alignSelf: 'center', color: '#fff', fontSize: 12, fontWeight: '500' }}>Choose From Camera</Text>

                                </View>
                            </TouchableOpacity>


                            <TouchableOpacity onPress={PifromGal}>

                                <View style={{ width: 180, height: 40, backgroundColor: colors?.blue, alignSelf: 'center', marginTop: 10, borderRadius: 10, justifyContent: 'center' }}>
                                    <Text style={{ alignSelf: 'center', color: '#fff', fontSize: 12, fontWeight: '500' }}>Choose From Gallery</Text>

                                </View>
                            </TouchableOpacity>



                            <TouchableOpacity onPress={ModalOpen}>
                                <View style={{ width: 150, height: 40, backgroundColor: "red", alignSelf: 'center', marginTop: 10, borderRadius: 10, justifyContent: 'center' }}>
                                    <Text style={{ alignSelf: 'center', color: '#fff', fontSize: 12, fontWeight: '500' }}>Close</Text>

                                </View>
                            </TouchableOpacity>
                        </View>
                    </Modal>
                </View>


                {/* modal added end  */}

                {/* profile picture end */}

                <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>

                    <TextInput
                        style={styles.input}
                        onChangeText={setName}
                        value={name}
                        placeholder="Name"
                        defaultValue={data?.name}
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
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

                    <TextInput
                        style={styles.input}
                        onChangeText={setEmail}
                        value={email}
                        placeholder="Email"
                        keyboardType="email-address"
                        defaultValue={data?.email}
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                    />

                </View>

                <View style={{ width: '90%', alignSelf: 'center' }}>

                    <TextInput
                        style={styles.input}
                        onChangeText={setPhone}
                        value={phone}
                        placeholder="Phone Number"
                        keyboardType="numeric"
                        defaultValue={data?.phone}
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                    />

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

export default UpdateProfile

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
    profileimg: {
        width: 100, height: 100, borderRadius: 100, resizeMode: 'contain', borderWidth: 1, borderColor: '#000', position: 'absolute', alignSelf: 'center'
    },
    uploadimg: {
        resizeMode: 'contain',
        width: 25,
        height: 25, alignSelf: 'center',
        tintColor: 'blue',
        padding: 10,
        marginTop: 70, marginLeft: 60
    }
})

