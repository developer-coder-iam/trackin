import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Platform, ActivityIndicator } from 'react-native'
import colors from '../../components/Colors'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';

const More = (props) => {
    const [role, setRole] = useState('')
    const isFocused = useIsFocused();




    useEffect(() => {
        if (isFocused) {
            get();

        }
    }, [isFocused]);

    const get = async () => {
        const role = await AsyncStorage.getItem('role')
        setRole(role)
    }



 




    return (
        <View style={{ flex: 1, marginBottom: 70 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={styles.headertext}>More</Text>
                    </View>
                    :
                    <View style={styles.headerforios}>
                        <Text style={styles.headertextios}>More</Text>
                    </View>


            }
            {/* Header part start >>>>>>>>>>>>>>>>> */}


            {/* section start */}
            <ScrollView>


                <View>
                    <Text style={{ fontWeight: 'bold', color: "#000", margin: 10, marginTop: 20 }}>Employee</Text>
                </View>




                <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1, marginTop: 5 }}>
                    <TouchableOpacity onPress={() => props.navigation.navigate('AttendancesReqforEmloye')}>

                        <View style={{ flexDirection: "row" }}>
                            <Image
                                style={styles.usericon}
                                source={require('../../assets/arequest.png')}
                            />
                            <View>
                                <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}>My Attendance Request</Text>
                            </View>
                            <Image
                                style={styles.backend1}
                                source={require('../../assets/next.png')}
                            />
                        </View>
                        <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18 }}>

                        </View>
                    </TouchableOpacity>

                </View>




                {

                    //role == '6' || role == '5' || role == '4' || role == '3' ?
                    role == '6' || role == '5' ?

                        <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1 }}>
                            <TouchableOpacity onPress={() => props.navigation.navigate('AddEmployee')}>

                                <View style={{ flexDirection: "row" }}>
                                    <Image
                                        style={styles.usericon}
                                        source={require('../../assets/adds.png')}
                                    />
                                    <View>
                                        <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}>Add Employee</Text>
                                    </View>
                                    <Image
                                        style={styles.backend1}
                                        source={require('../../assets/next.png')}
                                    />
                                </View>
                                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18 }}>

                                </View>
                            </TouchableOpacity>

                        </View>
                        :
                        null


                }

                {
                    role == '2' ?

                        <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1, marginTop: 5 }}>
                            {/* <TouchableOpacity onPress={() => props.navigation.navigate('AttendancesEmployee')}> */}
                            <TouchableOpacity onPress={() => props.navigation.navigate('Arequest')}>

                                <View style={{ flexDirection: "row" }}>
                                    <Image
                                        style={styles.usericon}
                                        source={require('../../assets/arequest.png')}
                                    />
                                    <View>
                                        <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}>All Attendance Requests</Text>
                                    </View>
                                    <Image
                                        style={styles.backend1}
                                        source={require('../../assets/next.png')}
                                    />
                                </View>
                                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18 }}>

                                </View>
                            </TouchableOpacity>

                        </View>
                        :
                        null

                }




                {
                    //role == '6' || role == '5' || role == '3' || role == '2' ?
                    role == '6' || role == '5'  ?

                        <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1, marginTop: 5 }}>
                            <TouchableOpacity onPress={() => props.navigation.navigate('Leave')}>

                                <View style={{ flexDirection: "row" }}>
                                    <Image
                                        style={styles.usericon}
                                        source={require('../../assets/Work.png')}
                                    />
                                    <View>
                                        <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}>All Leave Requests</Text>
                                    </View>
                                    <Image
                                        style={styles.backend1}
                                        source={require('../../assets/next.png')}
                                    />
                                </View>
                                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18 }}>

                                </View>
                            </TouchableOpacity>

                        </View>
                        :
                        null

                }
                {
                    role == '6' || role == '3' ?

                        <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1, marginTop: 5 }}>
                            <TouchableOpacity onPress={() => props.navigation.navigate('Arequest')}>

                                <View style={{ flexDirection: "row" }}>
                                    <Image
                                        style={styles.usericon}
                                        source={require('../../assets/arequest.png')}
                                    />
                                    <View>
                                        <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}> All Attendence Requests </Text>
                                    </View>
                                    <Image
                                        style={styles.backend1}
                                        source={require('../../assets/next.png')}
                                    />
                                </View>
                                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18 }}>

                                </View>
                            </TouchableOpacity>

                        </View>
                        :
                        null

                }


                {

                    role == '6' ?
                        <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1, marginTop: 5 }}>
                            <TouchableOpacity onPress={() => props.navigation.navigate('ManageTerminal')}>

                                <View style={{ flexDirection: "row" }}>
                                    <Image
                                        style={styles.usericon}
                                        source={require('../../assets/manage.png')}
                                    />
                                    <View>
                                        <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}>Manage Terminals Radius</Text>
                                    </View>
                                    <Image
                                        style={styles.backend1}
                                        source={require('../../assets/next.png')}
                                    />
                                </View>
                                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18 }}>

                                </View>
                            </TouchableOpacity>

                        </View>
                        :
                        null


                }











                <View>
                    <Text style={{ fontWeight: 'bold', color: "#000", margin: 10, marginTop: 20 }}>Account</Text>
                </View>


                <View style={{ width: '100%', height: 75, backgroundColor: "#fff", elevation: 1 }}>
                    <TouchableOpacity onPress={() => props.navigation.navigate('Account')}>

                        <View style={{ flexDirection: "row" }}>
                            <Image
                                style={styles.usericon}
                                source={require('../../assets/Useac.png')}
                            />
                            <View>
                                <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 25, }}>Account Settings</Text>
                            </View>
                            <Image
                                style={styles.backend1}
                                source={require('../../assets/next.png')}
                            />
                        </View>
                    </TouchableOpacity>

                </View>


                <View>
                    <Text style={{ fontWeight: 'bold', color: "#000", margin: 10, marginTop: 20 }}>Help</Text>
                </View>

                <View style={{ width: '100%', height: 150, backgroundColor: "#fff", elevation: 1, margin: 1, marginRight: 1 }}>
                    <TouchableOpacity onPress={() => props.navigation.navigate('Support')}>

                        <View style={{ flexDirection: "row" }}>
                            <Image
                                style={styles.usericon}
                                source={require('../../assets/Question_light.png')}
                            />
                            <View>
                                <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 8, marginTop: 28, }}>Support</Text>
                            </View>
                            <Image
                                style={styles.backend1}
                                source={require('../../assets/next.png')}
                            />


                        </View>
                    </TouchableOpacity>

                    {/* Line>>>>>>>>>> */}
                    <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 18, }}>

                    </View>
                    {/* Line>>>>>>>>>> end */}
                    <TouchableOpacity onPress={() => props.navigation.navigate('Contact')}>

                        <View style={{ flexDirection: "row" }}>
                            <Image
                                style={styles.usericon1}
                                source={require('../../assets/Vec.png')}
                            />
                            <View>
                                <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 8, marginTop: 28, }}>Contact</Text>
                            </View>
                            <Image
                                style={styles.backend1}
                                source={require('../../assets/next.png')}
                            />
                        </View>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </View>
    )
}

export default More;

const styles = StyleSheet.create({
    header: {
        backgroundColor: colors?.blue,
        width: '100%',
        height: 60,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        justifyContent: 'center'
    },
    headerforios: {
        backgroundColor: colors?.blue,
        width: '100%',
        height: 100,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        justifyContent: 'center'
    },
    headertextios: {
        color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25
    },
    headertext: {
        color: "#fff", fontSize: 22, alignSelf: 'center',
    },

    backend: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginLeft: 320,
        tintColor: "#ABB2B9",
        marginTop: 25,
        position: 'absolute'

    },
    backend1: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginLeft: 320,
        tintColor: "#ABB2B9",
        marginTop: 25,
        position: 'absolute',

    },
    usericon: {
        width: 35,
        height: 35,
        resizeMode: 'contain',
        marginTop: 20,
        marginLeft: 15,
        // tintColor: '#99A3A4',

    },
    arequest: {
        width: 35,
        height: 35,
        resizeMode: 'contain',
        marginTop: 20,
        marginLeft: 15,
        tintColor: '#99A3A4',

    },
    managetermonal: {
        width: 30,
        height: 30,
        resizeMode: 'contain',
        marginTop: 22,
        marginLeft: 15,
        tintColor: '#99A3A4',

    },
    usericon1: {
        width: 27,
        height: 27,
        resizeMode: 'contain',
        marginTop: 25,
        marginLeft: 15,
    },


})

