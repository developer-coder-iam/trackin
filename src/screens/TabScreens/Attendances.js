import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, ImageBackground, Platform, BackHandler, PermissionsAndroid, ActivityIndicator, Pressable, Alert, useColorScheme } from 'react-native'
import colors from '../../components/Colors';
import ImagePicker from 'react-native-image-crop-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_BASE_URL } from '../../ApiBaseSetUp';
import Geolocation from '@react-native-community/geolocation'
import { Dropdown } from 'react-native-element-dropdown';
import DatePicker from 'react-native-date-picker';
import moment from 'moment';
import DeviceInfo from 'react-native-device-info';
import {requestCameraPermission} from '../../Permission'

const Attendances = (props) => {
const isDarkMode = useColorScheme() === 'dark';
    const [activeButton, setActiveButton] = useState('');
    const [activeButton1, setActiveButton1] = useState('');
    const [activeButton2, setActiveButton2] = useState('');
    const [loc, setloc] = useState('');
    const [checkin, setCheckin] = useState('');
    const [storesession, setStoresession] = useState('');
    const [storesessiontime, setStoresessiontime] = useState('');
    const [showLoader, setShowLoader] = useState(false);
    const [isModalVisiblebeneficial1, setModalVisiblebeneficial1] = useState(false);
    const [timecurrent, setTimecurrent] = useState('');
    const [currentLatitude, setCurrentLatitude] = useState(0);
    const [currentLongitude, setCurrentLongitude] = useState(0);
    const [value1, setValue1] = useState(null);
    const [value2, setValue2] = useState(null);
    const [isFocus, setIsFocus] = useState(false);
    const [isFocus1, setIsFocus1] = useState(false);
    const [terminal, setTerminal] = useState([]);
    const [HoldOn, setHoldOn] = useState("");
    const [supervisor, setsupervisor] = useState([]);
    const [Loader, setLoader] = useState(false);
    const [Hide, setHide] = useState("");
    const [AttendanceId, setAttendancesId] = useState("");
    const [clockIn, setClockIn] = useState("");
    const [isModalVisible, setModalVisible] = useState(false);

    const [date, setDate] = useState(new Date());
    const [open, setOpen] = useState(false);

    const [endDate, setEndDate] = useState(new Date());
    const [openEnd, setOpenEnd] = useState(false);

    const maxDate = new Date();
    const minDate = new Date();
    minDate.setDate(maxDate.getDate() - 3);



    const ModalOpen1 = () => {
        setModalVisiblebeneficial1(!isModalVisiblebeneficial1)
    }

    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };

    const fetchlist = async () => {
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        axios
            .get(API_BASE_URL + 'user/get/dashboard/data', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setHoldOn(res?.data?.data?.today_attendance?.timeOfDay)
                    setHide(res?.data?.data.today_attendance.AttendanceRequestStatus)
                    setAttendancesId(res?.data?.data.today_attendance.attendance_id)
                    setClockIn(res?.data?.data.today_attendance.is_clockin)
                }
            })
            .catch(error => {
            });
    }


    const CustomButton = ({ title, onPress, isActive, onSelectButton, disabled }) => {

        return (
            <TouchableOpacity
                disabled={disabled}
                style={{
                    backgroundColor: isActive ? colors?.blue : '#D3D3D3',
                    padding: 10,
                    borderRadius: 5,
                    margin: 5,
                    height:40,
                    alignItems: 'center'
                }}
                onPress={onPress}
            >
                <Text style={{ color: 'white' }}>{title}</Text>
            </TouchableOpacity>
        );
    };


    const checkLocationEnabled = async (indx) => {
        
        try {
            const enabled = await DeviceInfo.isLocationEnabled();
            if (enabled == true) {
                hitapi(indx)
                return;

            }
            if (enabled == false) {
                Alert.alert("Please enable your device location to continue.")
                return;

            }
            console.log(enabled)
        } catch (error) {
            console.error("Error checking location status:", error);
        }
    };



    const supervisorlist = async () => {

        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };
        axios
            .get(API_BASE_URL + 'user/get/supervisors', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setsupervisor(res?.data?.data)
                }
            })
            .catch(error => {
                console.log("errr:", error)
            });
    }

    useEffect(() => {
        supervisorlist()
    }, [])



    const datasuper = supervisor?.map(item => ({
        label: item?.name,
        value: item?.id,
    }));

    const SelectSupervisor = async () => {

        const AttendancesIdout = await AsyncStorage.getItem('attenIdOUT');

        if (activeButton1 == '') {
            alert('Please select your shift !')
            return;
        }
        if (activeButton2 == "") {
            alert('Please select shift break !')
            return;
        }

        if (value2 == null) {
            alert('Please select your reporting manager !')
            return;
        }

        setLoader(true)


        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            ShiftType: activeButton1,
            SupervisorId: value2,
            AttedanceDateTime: moment(date).format('MMMM Do YYYY, h:mm:ss a'),
            EndAttedenceDateTime: moment(endDate).format('MMMM Do YYYY, h:mm:ss a'),
            AttedanceBreak: activeButton2
        }
        console.log("bodyis", body)

        axios
            .post(API_BASE_URL + 'user/attendance/request', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    alert(res?.data?.message)
                    console.log("error.response.data.message", res.data.message)
                    setShowLoader(false)
                    setLoader(false)
                    props.navigation.navigate('Home')

                }
            })

            .catch(error => {
                setLoader(false)
                alert(error.response.data.message)
                console.log("error.response.data.message", error.response.data.message)
            });
    }


    const handleButtonPress = (buttonName) => {
        setActiveButton(buttonName);
    }
    const handleButtonPress1 = (buttonName) => {
        setActiveButton1(buttonName);
    }
    const handleButtonPress2 = (buttonName) => {
        setActiveButton2(buttonName);
    }

    const validate = async () => {
        if (activeButton == '') {
            Alert.alert('Please select your shift !')
            return;
        }
        if (value1 == null) {
            Alert.alert('Please select your terminal !')
            return;
        }
        if (activeButton !== '') {
              const allowed = await requestCameraPermission();
            //   console.log("pooja please try you can do it today")
    if (!allowed) {
        Alert.alert("info", "enable camera permission")
    };
            Choosefromcamera()
            return;
        }
    }
    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            terminallist()
            fetchlist()
        });
        return focusHandler;
    }, [props])

    const terminallist = async () => {
        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };


        axios
            .get(API_BASE_URL + 'user/get/terminals/list', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setTerminal(res?.data?.data)

                }
            })

            .catch(error => {
                setShowLoader(false)
            });
    }



    const options = terminal?.map(item => ({

        label: item?.terminal_name,
        value: item?.id,
    }));

    const Choosefromcamera = () => {
        ImagePicker.openCamera({
            width: 300,
            height: 400,
            cropping: true,
            includeBase64: true,
            useFrontCamera: true,
            cropperCircleOverlay: true,
            enableRotationGesture: true,
            freeStyleCropEnabled: true
        }).then(image => {
            checkLocationEnabled(image)
        });
    }

    const [time, setTime] = React.useState();
    React.useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date().toLocaleString([], { hour: '2-digit', minute: "2-digit" }));

        }, 1000);

        return () => {
            clearInterval(timer);
        };
    }, []);


    const sessiostatus = async () => {
        const AttendancesIdsession = await AsyncStorage.getItem('attenIdIN');
        const Checkintimesession = await AsyncStorage.getItem('Checkintimesession');
        const timecurrent = await AsyncStorage.getItem('Timecurrent');
        setTimecurrent(timecurrent)
        setStoresessiontime(Checkintimesession)
        setStoresession(AttendancesIdsession)

    }

    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            sessiostatus()
        });
        return focusHandler;
    }, [props]);



    useEffect(() => {
        function getLocationCords() {
            Geolocation.getCurrentPosition(
                position => {
                    const { latitude, longitude } = position.coords;

                    setCurrentLatitude(latitude)
                    setCurrentLongitude(longitude)

                },
                error => {
                    console.error(error.message);
                },
                { enableHighAccuracy: false, timeout: 20000 }
            )
        }
        getLocationCords()
    }, [])


    const hitapi = async (indx) => {
        AsyncStorage.setItem("Shift", activeButton)
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            PunchType: 'IN',
            ShiftType: activeButton,
            Longitude: currentLongitude,
            Latitude: currentLatitude,
            Selfie: `data:${indx.mime};base64,${indx.data}`,
            Terminalid: value1
        }
        axios
            .post(API_BASE_URL + 'user/attendance', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    AsyncStorage.setItem('attenIdIN', JSON.stringify(res?.data?.data?.attendance_id))
                    props.navigation.navigate('Home')
                    setCheckin(res?.data)
                    alert(res?.data?.message)
                    AsyncStorage.setItem('Checkintimesession', res?.data?.data?.ClockIn_Time.substring(20, 10));
                }
            })

            .catch(error => {
                setShowLoader(false)
                alert(error.response.data.message)
            });
    }

    return (

        <View style={{ flex: 1 }}>
            <DatePicker
                modal
                open={open}
                date={date}
                minimumDate={minDate}
                maximumDate={maxDate}
                onConfirm={(selectedDate) => {
                    setOpen(false);
                    setDate(selectedDate);
                }}
                onCancel={() => {
                    setOpen(false);
                }}
            />

            <DatePicker
                modal
                open={openEnd}
                date={endDate}
                minimumDate={minDate}
                maximumDate={maxDate}
                onConfirm={(selectedDate) => {
                setOpenEnd(false);
                setEndDate(selectedDate);
                }}
                onCancel={() => {
                setOpenEnd(false);
                }}
            />


            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={styles.headertext}>Attendances</Text>
                    </View>
                    :
                    <View style={styles.headerforios}>
                        <Text style={styles.headertextios}>Attendances</Text>
                    </View>


            }
            {/* Header part start >>>>>>>>>>>>>>>>> */}
            {/* Header part end >>>>>>>>>>>>>>>>> */}



            <ScrollView>

                {

                    AttendanceId == null || clockIn == 0 ?
                        <View style={{
                            width: '90%', height: 450, backgroundColor: "#fff", elevation: 4, alignSelf: "center", marginTop: 20, borderRadius: 20, margin: 5, shadowOffset: { width: 1, height: 1 },
                            shadowColor: '#566573',
                            shadowOpacity: 1.0,
                        }}>

                            <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 30 }}>
                                <View>
                                    <Image
                                        style={styles.img}
                                        source={require('../../assets/img1.png')}
                                    />

                                    <Text style={{ fontSize: 14, fontWeight: "500", color: "#000", alignSelf: "center", marginLeft: -10 }}> <Text>{timecurrent}</Text></Text>
                                    <Text style={{ fontSize: 12, fontWeight: "300", alignSelf: 'center' }}>Clock In</Text>
                                </View>
                                <View>
                                    <Image
                                        style={styles.img}
                                        source={require('../../assets/img1.png')}
                                    />
                                    <Text style={{ fontSize: 14, fontWeight: "500", color: "#000", alignSelf: 'center' }}>--:--</Text>
                                    <Text style={{ fontSize: 12, fontWeight: "300", alignSelf: "center" }}>Clock Out</Text>
                                </View>
                            </View>



                            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 10, margin: 10 }}>

                                <CustomButton
                                    title="Morning Shift"
                                    onPress={() => handleButtonPress("Morning")}
                                    isActive={activeButton === 'Morning'}
                                    disabled={HoldOn == "morning" ? false : true}
                                />
                                <CustomButton
                                    title="Noon Shift"
                                    onPress={() => handleButtonPress("Noon")}
                                    isActive={activeButton === 'Noon'}
                                    disabled={HoldOn == "afternoon" ? false : true}

                                />
                                <CustomButton
                                    title="Evening Shift"
                                    onPress={() => handleButtonPress("Evening")}
                                    isActive={activeButton === 'Evening'}
                                    disabled={HoldOn == "evening" ? false : true}

                                />
                            </View>

                            {/* terminal */}

                            <View style={{
                                width: "85%", alignSelf: 'center',

                            }}>
                                <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, }}>Select Terminal</Text>

                                <Dropdown
                                    style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                                    placeholderStyle={styles.placeholderStyle}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    iconStyle={styles.iconStyle}
                                    data={options}
                                    search
                                    maxHeight={300}
                                    labelField="label"
                                    valueField="value"
                                    placeholder={!isFocus ? 'Select item' : '...'}
                                    searchPlaceholder="Search..."
                                    placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                                    value={value1}
                                    onFocus={() => setIsFocus(true)}
                                    onBlur={() => setIsFocus(false)}
                                    onChange={item => {
                                        setValue1(item.value);
                                        setIsFocus(false);
                                    }}

                                />

                            </View>
                            {/* terminal */}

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

                            <TouchableOpacity onPress={validate}>

                                <Image
                                    style={styles.imgmiddle}
                                    source={require('../../assets/camera.png')}
                                />

                                <Text style={{ alignSelf: 'center', fontSize: 22, fontWeight: 'bold', letterSpacing: 2, color: colors?.blue }}>Take Selfie</Text>

                            </TouchableOpacity>


                            {
                                loc == "true" ?
                                    <View style={{ flexDirection: "row", marginTop: 120, alignSelf: "center" }}>
                                        <Image
                                            style={styles.locationicon}
                                            source={require('../../assets/location-cross.png')}
                                        />



                                        <TouchableOpacity onPress={contactpermission}>

                                            <Text style={{ fontWeight: '900' }}>Unable to detect location. <Text style={{ color: "#2413EC" }}>Turn on Location.</Text></Text>
                                        </TouchableOpacity>
                                    </View>

                                    :

                                    null
                            }

                        </View>

                        :

                        <View style={{
                            width: '88%', height: 400, backgroundColor: "#fff", elevation: 4, alignSelf: "center", marginTop: 20, borderRadius: 20, margin: 5, shadowOffset: { width: 1, height: 1 },
                            shadowColor: '#566573',
                            shadowOpacity: 1.0
                        }}>


                            <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 30 }}>
                                <View>
                                    <Image
                                        style={styles.img}
                                        source={require('../../assets/img1.png')}
                                    />

                                    <Text style={{ fontSize: 20, fontWeight: "500", color: "#000", alignSelf: "center" }}>{storesessiontime}</Text>
                                    <Text style={{ fontSize: 12, fontWeight: "300", alignSelf: 'center' }}>Clock in</Text>
                                </View>
                                <View>
                                    <Image
                                        style={styles.img}
                                        source={require('../../assets/img1.png')}
                                    />
                                    <Text style={{ fontSize: 20, fontWeight: "500", color: "#000", alignSelf: 'center' }}>--:--</Text>
                                    <Text style={{ fontSize: 12, fontWeight: "300", alignSelf: "center" }}>Clock Out</Text>
                                </View>
                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 10, marginHorizontal: 10 }}>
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
                                            marginTop: -140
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


                            </View>



                            <Image
                                style={styles.imgmiddle1}
                                source={require('../../assets/chec.png')}
                            />

                            <Text style={{ alignSelf: 'center', fontSize: 22, fontWeight: 'bold', letterSpacing: 2, color: '#D5D8DC' }}>Already Clock In</Text>






                            {
                                loc == "true" ?
                                    <View style={{ flexDirection: "row", marginTop: 120, alignSelf: "center" }}>
                                        <Image
                                            style={styles.locationicon}
                                            source={require('../../assets/location-cross.png')}
                                        />



                                        <TouchableOpacity onPress={contactpermission}>

                                            <Text style={{ fontWeight: '900' }}>Unable to detect location. <Text style={{ color: "#2413EC" }}>Turn on Location.</Text></Text>
                                        </TouchableOpacity>
                                    </View>

                                    :

                                    null
                            }

                        </View>
                }


                {/* Selet lateer Manager */}


                <View style={{
                    width: '88%', height:  520, backgroundColor: "#fff", elevation: 4, alignSelf: "center", marginTop: 20, borderRadius: 20, margin: 5, shadowOffset: { width: 1, height: 1 },
                    shadowColor: '#566573',
                    shadowOpacity: 1.0, marginBottom: 100,


                }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, alignSelf: "center", marginTop: 5, padding: 10 }}>Send Attendance Request</Text>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buttonContainer}>

                        <CustomButton
                            title="Morning Shift"
                            onPress={() => handleButtonPress1("Morning")}
                            isActive={activeButton1 === 'Morning'}
                        // disabled={HoldOn == "morning" ? false : true}
                        />
                        <CustomButton
                            title=" Noon Shift "
                            onPress={() => handleButtonPress1("Noon")}
                            isActive={activeButton1 === 'Noon'}
                        ///  disabled={HoldOn == "afternoon" ? false : true}

                        />
                        <CustomButton
                            title="Evening Shift"
                            onPress={() => handleButtonPress1("Evening")}
                            isActive={activeButton1 === 'Evening'}
                        //  disabled={HoldOn == "evening" ? false : true}

                        />
                    </ScrollView>

                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginLeft: 30, marginBottom: -5 }}>Shift Break</Text>


                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.buttonContainer}>

                        <CustomButton
                            title=" No break "
                            onPress={() => handleButtonPress2("0")}
                            isActive={activeButton2 === '0'}
                        />
                        
                        
                        <CustomButton
                            title=" 15 Mins "
                            onPress={() => handleButtonPress2("15")}
                            isActive={activeButton2 === '15'}
                        />

                        <CustomButton
                            title=" 30 Mins "
                            onPress={() => handleButtonPress2("30")}
                            isActive={activeButton2 === '30'}
                        />
                        <CustomButton
                            title=" 45 Mins "
                            onPress={() => handleButtonPress2("45")}
                            isActive={activeButton2 === '45'}

                        />
                        <CustomButton
                            title=" 1 Hour "
                            onPress={() => handleButtonPress2("60")}
                            isActive={activeButton2 === '60'}

                        />
                        <CustomButton
                            title=" More than an hour "
                            onPress={() => handleButtonPress2("1+")}
                            isActive={activeButton2 === '120'}
                        />
                    </ScrollView>

                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginLeft: 30, marginBottom: 10 }}>Start Shift Date & Time</Text>


                    <View style={{ width: '85%', height: 40, borderWidth: 0.5, borderColor: 'grey', borderRadius: 5, justifyContent: 'center', alignSelf: 'center' }}>
                        <TouchableOpacity onPress={() => setOpen(true)}>
                            <View style={{ flexDirection: 'row', alignSelf: 'center', }}>

                                <Text style={{ fontSize: 16, fontWeight: "500", color: '#000', marginHorizontal: 5 }}>{date == '' ? <Text>Select date</Text> : moment(date).format('MMMM Do YYYY, h:mm:ss a')}</Text>

                                <Image
                                    style={styles.calimg}
                                    source={require('../../assets/calendar.png')}
                                />

                            </View>
                        </TouchableOpacity>

                    </View>


                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginLeft: 30, marginBottom: 10, marginTop: 15 }}>End Shift Date & Time</Text>

                        <View style={{ width: '85%', height: 40, borderWidth: 0.5, borderColor: 'grey', borderRadius: 5, justifyContent: 'center', alignSelf: 'center' }}>
                            <TouchableOpacity onPress={() => setOpenEnd(true)}>
                                <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
                                    <Text style={{ fontSize: 16, fontWeight: "500", color: '#000', marginHorizontal: 5 }}>
                                    {endDate === '' ? 'Select date' : moment(endDate).format('MMMM Do YYYY, h:mm:ss a')}
                                    </Text>
                                    <Image
                                    style={styles.calimg}
                                    source={require('../../assets/calendar.png')}
                                    />
                                </View>
                            </TouchableOpacity>
                        </View>

                    {/* terminal */}

                    <View style={{
                        width: "85%", alignSelf: 'center', top: 10

                    }}>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginBottom: 10 }}>Submit Request To</Text>

                        <Dropdown
                            style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={datasuper}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder={!isFocus1 ? 'Please Select' : '...'}
                            searchPlaceholder="Search..."
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            value={value2}
                            onFocus={() => setIsFocus1(true)}
                            onBlur={() => setIsFocus1(false)}
                            onChange={item => {
                                setValue2(item.value);
                                setIsFocus1(false);
                            }}

                        />

                    </View>
                    {/* terminal */}

                    <TouchableOpacity onPress={SelectSupervisor} style={{ width: '90%', height: 40, backgroundColor: colors.blue, alignSelf: 'center', marginTop: 40,marginBottom:20, borderRadius: 10, justifyContent: "center" }}>

                        {
                            Loader == true ?
                                <ActivityIndicator size="small" color="#fff" />
                                :

                                <Text style={{ alignSelf: 'center', color: "#fff" }}>Submit</Text>
                        }

                    </TouchableOpacity>



                </View>




            </ScrollView>


        </View>
    )
}

export default Attendances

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
    arrowbac: {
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
    img: {
        width: 20,
        height: 20,
        resizeMode: "contain",
        alignSelf: 'center',
    },
    img2: {
        width: 18,
        height: 18,
        resizeMode: "contain",
        alignSelf: 'center'
    },
    checkinroot: {
        resizeMode: "contain",
        width: '87%', height: '74%',
        alignSelf: "center",
        marginTop: 55,
        // margin: -15,


    },
    imgmiddle: {
        resizeMode: 'contain',
        alignSelf: 'center',
        width: 120,
        height: 120,
        marginTop: 40
    },
    imgmiddle1: {
        resizeMode: 'contain',
        alignSelf: 'center',
        width: 120,
        height: 120,
        marginTop: 40,
    },
    locationicon: {
        resizeMode: "contain",
        tintColor: "#2413EC",
        height: 22,
        width: 22
    },
    mapimg: {
        resizeMode: 'contain',
        width: '85%',
        height: 140,
        borderRadius: 20,
        alignSelf: "center",
        margin: 10, borderWidth: 1,
        borderColor: '#fff',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0


    },


    // dropdown
    dropdown: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
    },
    icon: {
        marginRight: 5,
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
    },
    placeholderStyle: {
        fontSize: 16,
    },
    selectedTextStyle: {
        fontSize: 16,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
    calimg: {
        width: 20,
        height: 20,
        resizeMode: 'contain'
    },
    buttonContainer:{
        flexDirection: 'row',
        marginTop: 10,
        margin: 10,     
    }





})

