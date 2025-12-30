
import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, TextInput, BackHandler, ActivityIndicator, useColorScheme } from 'react-native'
import colors from '../../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../../ApiBaseSetUp';
import axios from 'axios';
import { ScrollView } from 'react-native-gesture-handler';
import Modal from "react-native-modal";




const data = [
    {
        id: 1,
        name: 'Rahul'
    }
]


const ArequestDetails = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [datalist, setDatalist] = useState([])
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const [desig, setDesig] = useState("")
    const [isModalVisiblebeneficial, setModalVisiblebeneficial] = useState(false);
    const [isModalVisiblebeneficial1, setModalVisiblebeneficial1] = useState(false);
    const [inputHeight, setInputHeight] = useState(50);
    const [comment, setComment] = useState('');
    const [showLoader, setShowLoader] = useState(false);

    function handleBackButtonClick() {
        props.navigation.goBack();
        return true;
    }
    // console.log("props as :",props.route.params.Alldata)

    const image = props?.route?.params?.Alldata?.image


    const handleContentSizeChange = (event) => {
        setInputHeight(event.nativeEvent.contentSize.height);
    };

    const ModalOpen = () => {
        setModalVisiblebeneficial(!isModalVisiblebeneficial)
    }
    const ModalOpen1 = () => {
        setModalVisiblebeneficial1(!isModalVisiblebeneficial1)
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


    const fetchlist = async () => {

        if (comment == '') {
            alert("Please write comments")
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

            AttendanceRequestId: props?.route?.params?.Alldata?.AttedanceId,
            Status: 2,
            RejectReason: comment
        }

        axios
            .post(API_BASE_URL + 'user/update/attendance/request/status', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    ModalOpen()
                    // alert(res?.data?.message)
                    props.navigation.navigate('Arequest')

                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }

    const forapprove = async () => {


        setShowLoader(true)

        const token = await AsyncStorage.getItem('JWT');


        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };


        const body = {

            AttendanceRequestId: props?.route?.params?.Alldata?.AttedanceId,
            Status: 1,
            RejectReason: ""
        }

        axios
            .post(API_BASE_URL + 'user/update/attendance/request/status', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    ModalOpen1()
                    alert(res?.data?.message)
                    props.navigation.navigate('Arequest')
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }

    return (
        <View style={{ flex: 1 }}>
            {/* modal added  */}

            <View>
                <Modal isVisible={isModalVisiblebeneficial}
                    animationType="slide"
                >

                    <View style={{ width: '100%', height: 240, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6, borderWidth: 1, borderColor: 'green' }}>

                        <View>
                            <Text style={{ fontSize: 18, margin: 5, marginLeft: 15, color: colors?.blue, fontWeight: "500" }}>Reason of Rejection</Text>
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


                        {/* loader end>>>> */}
                        <View style={styles.writemsgroot}>
                            <TextInput
                                multiline={true}
                                  value={comment}
                                onChangeText={setComment}
                                style={[styles.textInput, { height: inputHeight }]}
                                onContentSizeChange={handleContentSizeChange}
                                placeholder='Write Here'
                                maxLength={150}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />

                        </View >
                        <View style={{ flexDirection: "row", justifyContent: 'space-evenly' }}>

                            <TouchableOpacity onPress={ModalOpen}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.red, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Cancel</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={fetchlist}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Submit</Text>
                                </View>
                            </TouchableOpacity>

                        </View>


                    </View>
                </Modal>
            </View>


            {/* modal added end  */}


            {/* modal added 2nd   */}

            <View>
                <Modal isVisible={isModalVisiblebeneficial1}
                    animationType="slide"
                >

                    <View style={{ width: '80%', height: 140, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6, borderWidth: 1, borderColor: 'green', justifyContent: 'center' }}>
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

                        <Text style={{ alignSelf: 'center', fontSize: 16, fontWeight: '500', letterSpacing: 1, color: "#000", marginTop: 15 }}>Are you sure to Approved ?</Text>

                        <View style={{ flexDirection: "row", justifyContent: 'space-evenly', marginTop: 35 }}>
                            <TouchableOpacity onPress={ModalOpen1}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.red, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Cancel</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={forapprove}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Approve</Text>
                                </View>
                            </TouchableOpacity>

                        </View>


                    </View>
                </Modal>
            </View>


            {/* modal added end  */}
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Employee's Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Employee's Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            <ScrollView>


                <View style={{ width: '95%', height: 1000, backgroundColor: '#fff', alignSelf: 'center', marginTop: 10, borderRadius: 10, elevation: 4, marginBottom: 10, }}>



                    <Image
                        style={styles.profileimg}
                        source={{ uri: image == null ? 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' : "https://attendance.pyrexapps.com/storage/app/public/selfies/" + image }} />



                    <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 30 }}>
                        <View>
                            <Image
                                style={styles.img}
                                source={require('../../../assets/img1.png')}
                            />

                            <Text style={{ fontSize: 20, fontWeight: "500", color: "#000", alignSelf: "center" }}>{props?.route?.params?.Alldata?.ClockIn_Time == null ? "00:00" : props?.route?.params?.Alldata?.ClockIn_Time.substring(20, 10)}</Text>
                            <Text style={{ fontSize: 12, fontWeight: "300", alignSelf: 'center' }}>Clock in</Text>


                        </View>

                        <View>
                            <Image
                                style={styles.img}
                                source={require('../../../assets/img1.png')}
                            />

                            <Text style={{ fontSize: 20, fontWeight: "500", color: "#000", alignSelf: 'center' }}>{props?.route?.params?.Alldata?.ClockOut_Time == null ? "00:00" : props?.route?.params?.Alldata?.ClockOut_Time.substring(20, 10)}</Text>
                            <Text style={{ fontSize: 12, fontWeight: "300", alignSelf: "center" }}>Clock Out</Text>


                        </View>


                    </View>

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
                                placeholder='Name Not Found'
                                onChangeText={setName}
                                // placeholderTextColor={'#000'}
                                value={props?.route?.params?.Alldata?.user_name}
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />


                        </View>

                    </View>


                    {/* input boxes */}
                    {/* input boxes */}


                    {/* input boxes */}
                    {/* input boxes */}


                    {/* input boxes */}
                    {/* input boxes */}
                    <Text style={styles.textinputhead}>Designation</Text>
                    <View style={styles.textinputroot}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                style={styles.editproimg}
                                source={require('../../../assets/job.png')}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder='Designation not found'
                                onChangeText={setDesig}
                                value={props?.route?.params?.Alldata?.des}
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />
                        </View>
                    </View>

                    <Text style={styles.textinputhead}>Shift Type</Text>
                    <View style={styles.textinputroot}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                style={styles.editproimg}
                                source={require('../../../assets/shift.png')}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder='Shift not found'
                                onChangeText={setDesig}
                                value={props?.route?.params?.Alldata?.ShiftType}
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />
                        </View>
                    </View>
                    <Text style={styles.textinputhead}>Shift Start Time</Text>
                    <View style={styles.textinputroot}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                style={styles.editproimg}
                                source={require('../../../assets/img2.png')}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder='DateTime not found'
                                onChangeText={setDesig}
                                value={props?.route?.params?.Alldata?.ClockIn_Time
                                }
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />
                        </View>
                    </View>
                    <Text style={styles.textinputhead}>Shift End Time</Text>
                    <View style={styles.textinputroot}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                style={styles.editproimg}
                                source={require('../../../assets/img2.png')}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder='DateTime not found'
                                onChangeText={setDesig}
                                value={props?.route?.params?.Alldata?.ClockOut_Time
                                }
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />
                        </View>
                    </View>
                    <Text style={styles.textinputhead}>Shift Break</Text>
                    
                    <View style={styles.textinputroot}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                style={styles.editproimg}
                                source={require('../../../assets/Work.png')}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder='Break not found'
                                onChangeText={setDesig}
                                value={
                                    props.route.params.Alldata.Break === null
                                        ? "N/A"
                                        : props.route.params.Alldata.Break === 0
                                        ? "No Break"
                                        : `${props.route.params.Alldata.Break} Mins`
                                }
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            />
                        </View>
                    </View>


                    <Text style={styles.textinputhead}>Locations</Text>
                    <View style={styles.textinputroot}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image
                                style={styles.editproimg}
                                source={require('../../../assets/loca.png')}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="N/A"
                                onChangeText={setDesig}
                                value={props?.route?.params?.Alldata?.terminal_name}
                                editable={false}
                                placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            // defaultValue={datalist?.data?.designation
                            // }

                            />
                        </View>

                    </View>


                    {/* input boxes */}


                    <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 }}>
                        <TouchableOpacity onPress={ModalOpen}>
                            <View style={{ width: 100, height: 45, backgroundColor: colors?.red, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                                <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Reject</Text>

                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => ModalOpen1()}>
                            <View style={{ width: 100, height: 45, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                                <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Approve</Text>

                            </View>
                        </TouchableOpacity>



                    </View>

                </View>

            </ScrollView>






        </View>
    )
}

export default ArequestDetails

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
        width: '100%',
        color: '#000'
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
    },
    img: {
        width: 20,
        height: 20,
        resizeMode: "contain",
        alignSelf: 'center',
    },
    writemsgroot: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 10,
        borderWidth: 1,
        height: 120,
        borderRadius: 10,
        borderColor: "#7F7F7F"
    },
    textInput: {
        // borderWidth: 1,
        borderColor: 'gray',
        // padding: 10,
        fontSize: 16,
        textAlignVertical: 'top',
        margin: 10
    },
})

