



import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, TextInput, BackHandler, useColorScheme } from 'react-native'
import colors from '../../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../../ApiBaseSetUp';
import axios from 'axios';
import { ScrollView } from 'react-native-gesture-handler';


const data = [
    {
        id: 1,
        name: 'Rahul'
    }
]


const AttendancesEmloyeeDetails = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [datalist, setDatalist] = useState([])
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [desig, setDesig] = useState("")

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




    // useEffect(() => {
    //     fetchlist()
    // }, [])

    const staffid = props?.route.params?.emid

    const fetchlist = async () => {

        //setShowLoader(true)

        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };


        const body = {
            staff_id: staffid
        }

        axios
            .post(API_BASE_URL + 'user/get/staff/details', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    // setShowLoader(false)
                    setDatalist(res?.data)
                }
            })

            .catch(error => {
                //setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }

    return (
        <View style={{ flex: 1 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}> My Attendances Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}> My Employee's Details</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            <ScrollView>

                <Image
                    style={styles.profileimg}
                    source={{ uri: 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' }} />

                {/* input boxes */}
                <Text style={styles.textinputhead}>Name</Text>
                <View style={styles.textinputroot}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/pr.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter Name'
                            onChangeText={setName}
                            value={name}
                            defaultValue={datalist?.data?.name}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />


                    </View>

                </View>

                {/* input boxes */}
                {/* input boxes */}
                <Text style={styles.textinputhead}>Email</Text>
                <View style={styles.textinputroot}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/pr.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter email'
                            onChangeText={setEmail}
                            value={email}
                            defaultValue={datalist?.data?.email}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />


                    </View>

                </View>

                {/* input boxes */}
                {/* input boxes */}
                <Text style={styles.textinputhead}>Phone</Text>
                <View style={styles.textinputroot}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/pr.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter Phone'
                            onChangeText={setPhone}
                            value={phone}
                            defaultValue={datalist?.data?.phone}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />


                    </View>

                </View>

                {/* input boxes */}
                {/* input boxes */}
                <Text style={styles.textinputhead}>Designation</Text>
                <View style={styles.textinputroot}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/pr.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter Designation'
                            onChangeText={setDesig}
                            value={desig}
                            defaultValue={datalist?.data?.designation
                            }
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 

                        />


                    </View>

                </View>

                {/* input boxes */}





            </ScrollView>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
                <TouchableOpacity onPress={() => alert('Soon !')}>
                    <View style={{ width: 100, height: 45, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                        <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Approve</Text>

                    </View>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => alert('Soon !')}>
                    <View style={{ width: 100, height: 45, backgroundColor: colors?.red, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                        <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Reject</Text>

                    </View>
                </TouchableOpacity>

            </View>





        </View>
    )
}

export default AttendancesEmloyeeDetails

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
    // >>>>>

    profileimg: {
        resizeMode: 'contain',
        width: 110,
        height: 110,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: colors?.blue,
        alignSelf: 'center', marginTop: 15
    },
    input: {
        height: 40,
        padding: 10,
        fontWeight: 'bold',
        width: '100%'
    },
    editproimg: {
        resizeMode: "contain",
        width: 25,
        height: 25,
        alignSelf: 'center',
        tintColor: '#999999',
        marginLeft: 10

    },
    textinputhead: {
        fontSize: 18,
        marginLeft: 20,
        color: '#000',
        fontWeight: "500",
        marginTop: 20
    },
    textinputroot: {
        borderWidth: 1,
        width: '90%',
        alignSelf: 'center',
        height: 50,
        marginTop: 30,
        justifyContent: 'center',
        borderRadius: 5,
        borderColor: '#999999',
        marginTop: 5
    }
})

