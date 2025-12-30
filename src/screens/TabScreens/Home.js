import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Platform, StatusBar, BackHandler, Alert, PermissionsAndroid, ActivityIndicator, TextInput, useColorScheme } from 'react-native'
import colors from '../../components/Colors';
import Speedometer from 'react-native-speedometer-chart';
import { BarChart } from "react-native-gifted-charts";
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../ApiBaseSetUp';
import Geolocation from '@react-native-community/geolocation';
import Modal from "react-native-modal";
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { Dropdown } from 'react-native-element-dropdown';
import { isEmpty } from 'lodash'
import moment from 'moment';
import RNAndroidLocationEnabler from 'react-native-android-location-enabler';
import DeviceInfo from "react-native-device-info";




//clock out tiome show loading in buitton 
//user permission enable forcelly
//shift add disbale enable

const Home = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    const isFocused = useIsFocused();
    const [data, setData] = useState([]);
    const [datadetails, setDatadetails] = useState([]);
    const [isModalVisiblebeneficial, setModalVisiblebeneficial] = useState(false);
    const [isModalVisibleTerminal, setModalVisibleTereminal] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    const [supervisor, setsupervisor] = useState([]);
    const [idstore, setIdstore] = useState('');
    const [outId, setOutid] = useState('');
    const [profileurl, setProfileurl] = useState('');
    const [supervi, setsupervi] = useState(null);
    const [currentLatitude, setCurrentLatitude] = useState(0);
    const [currentLongitude, setCurrentLongitude] = useState(0);
    const [terminal, setTerminal] = useState([]);
    const [value1, setValue1] = useState("");
    const [punchoutloader, setPunchoutloader] = useState(false);
    const [AttendanceId, setAttendancesId] = useState("");
    const [AttendanceIdOut, setAttendancesIdOut] = useState("");
    const [isclockIn, setisClockIn] = useState("");
    const [isFocus, setIsFocus] = useState(false);
    const [value3, setValue3] = useState(null);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);
    const [shiftBreak, setShiftBreak] = useState(null);
    const [isBreakFocus, setIsBreakFocus] = useState(false);


    const currentDate = new Date();
    const day = currentDate.getDate();
    const year = currentDate.getFullYear();
    const month = currentDate.toLocaleString('default', { month: 'long' });
    const options = { weekday: 'long' };
    const weekName = currentDate.toLocaleString('default', options);

    function getCurrentDayName() {
        const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const date = new Date();
        const dayIndex = date.getDay();
        return daysOfWeek[dayIndex];
    }
    //salert(isclockIn)
    const currentDayName = getCurrentDayName();


    const [date, setDate] = useState();
    const [icon, setIcon] = useState('day-cloudy');
    const [work, setWork] = useState('');
    useEffect(() => {
        setInterval(() => {
            setDate(new Date());
        }, 1000);
        generateGreetings();
    }, []);
    let tempDate = moment(date).format('MMMM Do YYYY');
    let tempTime = moment(date).format('HH:mm');

    function generateGreetings() {
        var currentHour = moment(date).format('HH');

        if (currentHour >= 3 && currentHour < 18) {
            return setIcon('day-cloudy');
        } else if (currentHour >= 18 && currentHour < 3) {
            return setIcon('night-alt-cloudy');
        }

    }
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
                //   alert('We are facing some technical issues team is looking into it.')
            });
    }



    const optionss = terminal?.map(item => ({
        label: item?.terminal_name,
        value: item?.id,
    }));


    const checkLocation = async () => {
        const enabled = await RNAndroidLocationEnabler.promptForEnableLocationIfNeeded({
            interval: 10000,
            fastInterval: 5000,
        });
        if (enabled) {

        } else {
        }
    };


    const checkLocationEnabled = async (indx) => {
        // console.log("asdfg")
        try {
            const enabled = await DeviceInfo.isLocationEnabled();
            if (enabled == true) {
                getLocationCords()
                return;

            }
            if (enabled == false) {
                alert('Please enable your device location to continue')
                return;

            }
            console.log(enabled)
        } catch (error) {
            console.error("Error checking location status:", error);
        }
    };



    const getLocationCords = () => {
        setPunchoutloader(true)

        Geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude } = position.coords;
                hitapi(latitude, longitude)
            },
            error => {
                console.error(error.message);
            },
            { enableHighAccuracy: false, timeout: 20000 }
        )
    }




    const ModalOpen = () => {
        AsyncStorage.removeItem('attenIdIN')
        setModalVisiblebeneficial(!isModalVisiblebeneficial)
    }
    const ModalOpenTerminal = () => {

        setModalVisibleTereminal(!isModalVisibleTerminal)

    }

    const ModalOpen1 = () => {
        fetchlist()
        AsyncStorage.removeItem('attenIdIN')
        setModalVisiblebeneficial(!isModalVisiblebeneficial)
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


    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            PressBtnforgetting();
            terminallist()
            checkLocation()
        });
        return focusHandler;
    }, [props])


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
                        setDatadetails(datafetch)
                    })

                }
            })

            .catch(error => {
                // alert('We are facing some technical issues team is looking into it.')
            });
    }




    useEffect(() => {
        const backAction = () => {
            Alert.alert('Hold on', 'Are you sure to Exit the Applications ?', [
                {
                    text: 'Cancel',
                    onPress: () => null,
                    style: 'cancel',
                },
                { text: 'YES', onPress: () => BackHandler.exitApp() },
            ]);
            return true;
        };
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction,
        );
        return () => backHandler.remove();
    }, []);

    useEffect(() => {
        if (isFocused) {
            fetchlist();

        }
    }, [isFocused]);
    useEffect(() => {
        const interval = setInterval(() => {
            fetchlist()
        }, 50000); // set interval to 1000ms (1 second)

        return () => clearInterval(interval); // cleanup function to clear interval
    }, []);


    const fetchlist = async () => {
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        const AttendancesIdsession = await AsyncStorage.getItem('attenIdIN');
        setIdstore(AttendancesIdsession)

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        axios
            .get(API_BASE_URL + 'user/get/dashboard/data', config)
            .then(res => {
                if (res?.data?.success === true) {
                    AsyncStorage.setItem('Timecurrent', data?.today_attendance?.ClockIn_Time.substring(16, 10))
                    setAttendancesId(res?.data?.data.today_attendance.attendance_id)
                    setAttendancesIdOut(res?.data?.data.today_attendance.is_clockout)
                    setisClockIn(res?.data?.data.today_attendance.is_clockin)
                    setData(res?.data?.data)
                    setShowLoader(false)
                }
            })
            .catch(error => {
                //  alert('We are facing some technical issues team is looking into it.')
            });
    }
    // hit api for chekout>>>>>>>>

    const hitapi = async (indx1, indx2) => {
        if (value1 == null) {
            alert('Please select your terminal !')
            return;
        }
        const token = await AsyncStorage.getItem('JWT');
        const ShiftType = await AsyncStorage.getItem('Shift');
        setPunchoutloader(true)

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            PunchType: "OUT",
            ShiftType: ShiftType,
            attendance_id: AttendanceId == null ? "" : AttendanceId,
            Longitude: indx2,
            Latitude: indx1,
            Selfie: "",
            Terminalid: value3

        }


        axios
            .post(API_BASE_URL + 'user/attendance', body, config)
            .then(res => {
                setPunchoutloader(false)
                if (res?.data?.success === true) {
                    // setShowLoader(false)
                    AsyncStorage.setItem('attenIdOUT', res?.data?.data?.attendance_id)
                    setOutid(JSON.stringify(res?.data?.data?.attendance_id))
                    AsyncStorage.removeItem('attenIdIN')
                    AsyncStorage.removeItem('Checkintimesession')
                    // ModalOpen()
                    fetchlist()
                    setShowSuccessPopup(true);
                    ModalOpenTerminal()
                    alert(res?.data?.message)

                }
            })

            .catch(error => {
                setPunchoutloader(false)
                alert(error.response.data.message)
                // alert('We are facing some technical issues team is looking into it.')
            });
    }


    const Attendancesreq = async () => {

        if (supervi == null) {
            alert('Please select your supervisor')
            return;
        }

        const token = await AsyncStorage.getItem('JWT');
        const AttendancesIdout = await AsyncStorage.getItem('attenIdOUT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            AttedanceId: AttendancesIdout,
            ShiftType: "Morning",
            SupervisorId: supervi
        }
        console.log("requesting ", body)
        axios
            .post(API_BASE_URL + 'user/attendance/request', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    fetchlist()
                    ModalOpen()
                    alert(res?.data?.message)
                    setShowLoader(false)
                }
            })

            .catch(error => {
                //  alert('We are facing some technical issues team is looking into it.')
            });
    }
    const Attendancesreq1 = async () => {
        if (!supervi || !shiftBreak) {
          alert('Please select both shift break and supervisor');
          return;
        }
      
        const token = await AsyncStorage.getItem('JWT');
        const ShiftType = await AsyncStorage.getItem('Shift');
        
        const body = {
        //   PunchType: "OUT",
        //   ShiftType: ShiftType,
          attendance_id: AttendanceId,
          SupervisorId: supervi,
          AttendenceBreak: shiftBreak // Add shift break
        };
        console.log("body is :", body)
      
        try {
          const res = await axios.post(API_BASE_URL + 'user/attendance/request', body, {
            headers: { Authorization: `Bearer ${token}`}
          });
      
          if (res.data.success) {
            setShowSuccessPopup(false);
            fetchlist(); // Refresh data
            alert(res.data.message);
          }
        } catch (error) {
            console.log("erreeeee", error)
          alert(error.response?.data?.message || 'Request failed');
        }
      };
    // hit api for chekout>>>>>>>>end
    const supervisorlist = async () => {
        console.log("inisde supervisorlist")
        const token = await AsyncStorage.getItem('JWT');
        console.log("inisde supervisorlist2", token)
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };


        axios
            .get(API_BASE_URL + 'user/get/supervisors', config)
            .then(res => {
                if (res?.data?.success === true) {
                    console.log("fghj",res?.data?.success)
                    setsupervisor(res?.data?.data)
                    // alert(res?.data?.message)
                }
            })

            .catch(error => {
                console.log("error iss",error)
                //   alert('We are facing some technical issues team is looking into it.')
            });
    }

    useEffect(() => {
        supervisorlist()
    }, [])

    // console.log("data is ss:",supervisor )

    const datasuper = supervisor?.map(item => ({
        title: item?.name,
        id: item?.id,
    }));
    // console.log("datasupersd",datasuper)
// Add this transformation function above your component's return statement
const daysShort = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const currentDayIndex = new Date().getDay(); // 0 = Sunday, 6 = Saturday

// const transformGraphData = (graphData) => {
//   if (!graphData) return [];
  
//   // Reorder data to match Sunday-to-Saturday sequence
//   const orderedData = [
//     graphData[3], // Sunday
//     graphData[4], // Monday
//     graphData[5], // Tuesday
//     graphData[6], // Wednesday
//     graphData[0], // Thursday
//     graphData[1], // Friday
//     graphData[2]  // Saturday
//   ];
//   return orderedData.map((item, index) => ({
//     value: parseFloat(item.value),
//     label: daysShort[index],
//     frontColor: index === currentDayIndex ? colors.blue : '#2E4BA7',
//     topLabelComponent: () => (
//       <Text style={{ 
//         color: index === currentDayIndex ? colors.blue : 'black',
//         fontSize: 10 
//       }}>
//         {parseFloat(item.value).toFixed(1)}h
//       </Text>
//     )
//   }));
// };
// Update the transformation function
const transformGraphData = (graphData) => {
    if (!graphData) return [];
    
    // Get current day index (0 = Sunday, 6 = Saturday)
    const currentDayIndex = new Date().getDay();
    
    // Reorder data to match Sunday-to-Saturday sequence
    const orderedData = [
      graphData[3], // Sunday
      graphData[4], // Monday
      graphData[5], // Tuesday
      graphData[6], // Wednesday
      graphData[0], // Thursday
      graphData[1], // Friday
      graphData[2]  // Saturday
    ];
  
    return orderedData.map((item, index) => {
      const isCurrentDay = index === currentDayIndex;
      
      return {
        value: parseFloat(item.value),
        label: daysShort[index],
        frontColor: isCurrentDay ? colors.blue : '#2E4BA7',
        // Add custom label styling
        labelTextStyle: {
          color: isCurrentDay ? colors.blue : 'black',
          fontWeight: isCurrentDay ? 'bold' : 'normal'
        },
        // Force minimum bar height for visibility
        topLabelComponent: () => (
          <Text style={{ 
            color: isCurrentDay ? colors.blue : 'black',
            fontSize: 10 
          }}>
            {parseFloat(item.value).toFixed(1)}h
          </Text>
        )
      };
    });
  };
    if (showLoader == false) {

        return (
            <View style={{ flex: 1 }}>

                {/* modal added  */}

                <View>
                    <Modal isVisible={isModalVisiblebeneficial}
                        animationType="slide"
                    >


                        <View style={{ width: '100%', height: 200, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6 }}>
                            <View style={{
                                width: "70%", marginRight: 15, alignSelf: 'center', marginTop: 15

                            }}>
                                <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginBottom: 5, }}>Select Reporting Manager</Text>
                                <Dropdown
                                    options={datasuper}
                                    onSelect={text => setsupervi(text.id)}
                                    headerTilte={'Select Supervisor'}
                                    placeholderText={isEmpty(supervi) ? 'Select Supervisor' : supervi}
                                    placeHolderTextStyle={
                                        isEmpty(supervi) ? { color: '#D3D3D3' } : { color: 'black' }
                                    }
                                />


                            </View>

                            <View style={{ flexDirection: "row", justifyContent: 'space-evenly', marginTop: 40 }}>
                                <TouchableOpacity onPress={ModalOpen1}>
                                    <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, borderRadius: 10, justifyContent: 'center' }}>

                                        <Text style={{ color: "#fff", fontSize: 18, alignSelf: "center" }}>Later</Text>

                                    </View>
                                </TouchableOpacity>


                                <TouchableOpacity onPress={Attendancesreq}>
                                    <View style={{ width: 100, height: 40, backgroundColor: "green", borderRadius: 10, justifyContent: 'center' }}>

                                        <Text style={{ color: "#fff", fontSize: 18, alignSelf: "center" }}>Submit</Text>

                                    </View>
                                </TouchableOpacity>



                            </View>


                        </View>
                    </Modal>
                    <Modal isVisible={showSuccessPopup}>
  <View style={styles.successModal}>
    <Text style={styles.modalTitle}>Send Attendance Request</Text>

    {/* Shift Break Selection */}
    <Text style={styles.label}>Shift Break</Text>
    <ScrollView horizontal>
      {['0','15', '30', '45', '60', '1+'].map((minutes) => (
        <TouchableOpacity
          key={minutes}
          style={[
            styles.breakButton,
            shiftBreak === minutes && { backgroundColor: colors.blue }
          ]}
          onPress={() => setShiftBreak(minutes)}
        >
          <Text style={shiftBreak === minutes ? styles.activeText : styles.inactiveText}>
          {minutes == '0' ? "No break" : minutes == '1+' ? "More than an hour" : `${minutes} Mins`}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>

    {/* Reporting Manager Dropdown */}
    <Text style={styles.label}>Submit Request To</Text>
    <Dropdown
      style={[styles.dropdown, { height: 50, borderWidth: 1, borderColor: 'gray' }]}
      data={datasuper}
      labelField="title"
      valueField="id"
      placeholder="Select Manager"
      placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
      value={supervi}
      maxHeight={300}
      onChange={item => setsupervi(item.id)}
    />

    {/* Action Buttons */}
    <View style={styles.modalButtonContainer}>
  <TouchableOpacity 
    style={styles.cancelButton}
    onPress={() => setShowSuccessPopup(false)}
  >
    <Text style={styles.buttonText}>Cancel</Text>
  </TouchableOpacity>
  
  <TouchableOpacity 
    style={styles.submitButton}
    onPress={Attendancesreq1}
  >
    <Text style={styles.buttonText}>Submit</Text>
  </TouchableOpacity>
</View>
  </View>
</Modal>
                </View>


                {/* modal added end  */}
                {/* modal added for terminal>>>>>>>>>>>>>>>  */}
                {/* rahul */}

                <View>
                    <Modal isVisible={isModalVisibleTerminal}
                        animationType="slide"
                    >


                        <View style={{ width: '100%', height: 200, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6, justifyContent: "center" }}>
                            {/* <View style={{
                                width: "70%", marginRight: 15, alignSelf: 'center',

                            }}>
                                <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, }}>Select Terminal</Text>
                                <Dropdown
                                    options={Terminaldata}
                                    onSelect={text => setValue1(text)}
                                    headerTilte={'Select Terminal'}
                                    placeholderText={isEmpty(value1) ? 'Select Terminal' : value1}
                                    placeHolderTextStyle={
                                        isEmpty(value1) ? { color: '#D3D3D3' } : { color: 'black' }
                                    }
                                />

                            </View> */}

                            <View style={{
                                width: "85%", alignSelf: 'center',

                            }}>
                                <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginBottom: 5 }}>Select Terminal</Text>

                                <Dropdown
                                    style={[styles.dropdown, isFocus && { borderColor: 'blue' }]}
                                    placeholderStyle={styles.placeholderStyle}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    iconStyle={styles.iconStyle}
                                    data={optionss}
                                    search
                                    maxHeight={300}
                                    labelField="label"
                                    valueField="value"
                                    placeholder={!isFocus ? 'Select item' : '...'}
                                    placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                                    searchPlaceholder="Search..."
                                    value={value3}
                                    onFocus={() => setIsFocus(true)}
                                    onBlur={() => setIsFocus(false)}
                                    onChange={item => {
                                        setValue3(item.value);
                                        setIsFocus(false);
                                    }}

                                />

                            </View>

                            <View style={{ flexDirection: "row", justifyContent: 'space-evenly', marginTop: 20 }}>
                                <TouchableOpacity onPress={() => ModalOpenTerminal()}>
                                    <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, borderRadius: 10, justifyContent: 'center' }}>

                                        <Text style={{ color: "#fff", fontSize: 18, alignSelf: "center" }}>Cancel</Text>

                                    </View>
                                </TouchableOpacity>


                                <TouchableOpacity onPress={() =>

                                    checkLocationEnabled()

                                }>
                                    <View style={{ width: 100, height: 40, backgroundColor: "green", borderRadius: 10, justifyContent: 'center' }}>
                                        {
                                            punchoutloader == true ?

                                                <ActivityIndicator size="small" color="#0000ff" />
                                                :
                                                <Text style={{ color: "#fff", fontSize: 18, alignSelf: "center" }}>Submit</Text>



                                        }

                                    </View>
                                </TouchableOpacity>



                            </View>


                        </View>
                    </Modal>
                </View>


                {/* modal added for terminal >>>>>>>>  */}

                {
                    Platform.OS == 'android' ?
                        <View style={styles.header}>
                            <View style={styles.headermanage}>
                                <View>
                                    <Image
                                        style={styles.logo}
                                        source={require('../../assets/BrandLogo.png')}
                                    />
                                </View>
                                <View>
                                    <Text style={styles.hometext}>Home</Text>
                                </View>


                                <TouchableOpacity style={styles.profileButton} onPress={() => props.navigation.navigate('Profile')}>
                                    <Image
                                        style={styles.profileimg}
                                        source={{ uri: datadetails?.ProfileImage == null ? 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' : profileurl + '/' + datadetails?.ProfileImage }}
                                    />
                                </TouchableOpacity>

                            </View>
                            {/* dot>>>>>>>>>>>>>>>>> start */}
                            <View style={styles.dot}>

                            </View>


                            {/* dot>>>>>>>>>>>>>>>>> end */}

                        </View>

                        :

                        <View style={styles.headerforios}>
                            <View style={styles.headermanageios}>
                                <View>
                                    <Image
                                        style={styles.logo}
                                        source={require('../../assets/BrandLogo.png')}
                                    />

                                </View>
                                <View>
                                    <Text style={styles.hometext}>Home</Text>
                                </View>


                                <TouchableOpacity onPress={() => props.navigation.navigate('Profile')}>
                                    <Image
                                        style={styles.profileimg}
                                        source={{ uri: datadetails?.ProfileImage == null ? 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' : profileurl + '/' + datadetails?.ProfileImage }}
                                    />

                                </TouchableOpacity>

                            </View>
                            {/* dot>>>>>>>>>>>>>>>>> start */}
                            <View style={styles.dot}>

                            </View>


                            {/* dot>>>>>>>>>>>>>>>>> end */}



                        </View>


                }


                <ScrollView>

                    <View style={{ margin: 20, }}>
                        <Text style={styles.weak}>{currentDayName}</Text>
                        <View style={{ flexDirection: "row" }}>
                            <Text style={styles.dateint}>{day}</Text>
                            <Text style={styles.monthandyear}>{month + ' ' + year} </Text>
                        </View>
                    </View>

                    <View style={styles.todatattandance}>
                        <Text style={styles.todayattandancetext}>Today's Attendance</Text>
                        {
                            AttendanceId == null ? null :
                                <Text style={styles.todayattandancetext1}>Current Time:- {tempTime}</Text>

                        }
                    </View>

                    <View style={styles.speedometerroot}>

                        <View style={styles.speedmeter}>
                            <Speedometer
                                value={1}
                                totalValue={8}
                                outerColor={colors?.blue}
                                textStyle={{ color: 'green' }}
                                labelStyle={{ color: 'blue' }}
                                percentStyle={{ color: 'red', width: 100 }}
                                internalColor={colors?.blue}
                                size={300}
                                innerCircleStyle={{ width: 250, height: 125 }}
                            />
                        </View>

                        <View style={styles.timeroot}>
                            <Text style={styles.timetext}><Text>{data?.today_attendance?.TimeCompleted?.hours} H</Text> : <Text>{data?.today_attendance?.TimeCompleted?.minutes} M</Text></Text>
                            <Text style={styles.timecompletetext}>Time Completed</Text>

                        </View>

                        <View style={styles.speedmetertime}>

                            <View style={{ marginTop: 180 }}>
                                {/* <Text style={{ fontSize: 10, color: colors?.blue }}>{time}</Text> */}
                                <Text style={{ fontSize: 10, color: colors?.blue }}>{data?.today_attendance?.ClockIn_Time.substring(16, 10)}</Text>
                            </View>

                            <View style={{ marginTop: 180 }}>
                                {/* <Text style={{ fontSize: 10 }}>00:00</Text> */}
                                <Text style={{ fontSize: 10 }}>{data?.today_attendance?.ClockOut_Time.substring(16, 10)}</Text>
                            </View>
                        </View>


                        <View style={styles.clockinoutroot}>

                            {
                                AttendanceId === null || isclockIn === 0 ?

                                    <TouchableOpacity onPress={() => props.navigation.navigate('Attendances', {
                                        IN: "IN"
                                    })}>
                                        <View style={{ marginTop: 30, borderWidth: 2, width: 90, height: 45, borderColor: colors?.blue, justifyContent: "center", borderRadius: 15 }}>
                                            <Text style={styles.clockintext}>Clock In</Text>
                                        </View>
                                    </TouchableOpacity>

                                    :

                                    <TouchableOpacity disabled={true}>

                                        <View style={{ marginTop: 30, borderWidth: 2, width: 90, height: 45, borderColor: '#ABB2B9', justifyContent: "center", borderRadius: 15 }}>
                                            <Text style={styles.clockintextdisable}>Clock In</Text>
                                        </View>
                                    </TouchableOpacity>
                            }

                            {/* <TouchableOpacity onPress={hitapi}> */}

                            {

                                AttendanceId !== null && AttendanceIdOut == 0 ?

                                    <TouchableOpacity onPress={ModalOpenTerminal}>

                                        <View style={{ marginTop: 30, borderWidth: 2, width: 90, height: 45, borderColor: colors?.blue, justifyContent: "center", borderRadius: 15 }}>

                                            <Text style={styles.clockouttext}>Clock Out</Text>
                                        </View>
                                    </TouchableOpacity>
                                    :
                                    <TouchableOpacity disabled={true}>

                                        <View style={{ marginTop: 30, borderWidth: 2, width: 90, height: 45, borderColor: '#ABB2B9', justifyContent: "center", borderRadius: 15 }}>
                                            <Text style={styles.clockintextdisable}>Clock Out</Text>
                                        </View>
                                    </TouchableOpacity>

                            }

                        </View>
                    </View>



                    {/* <View style={styles.whoinoutroot}>
                    <Text style={styles.inouttext}>Who's In/Out</Text>
                    <Image
                        style={styles.arrow}
                        source={require('../../assets/arrow.png')}
                    />
                </View>

                <View style={styles.inbreakoutroot}>

                    <View style={{ flexDirection: "row", justifyContent: "space-evenly", marginTop: 15 }}>
                        <View style={styles.whoesinouttext}>
                            <Text style={{ alignSelf: "center", fontSize: 22, fontWeight: "bold", color: colors?.black }}>5</Text>
                            <Text style={{ alignSelf: "center", fontSize: 14 }}>In</Text>
                        </View>

                        <View style={styles.whoesinouttext}>
                            <Text style={{ alignSelf: "center", fontSize: 22, fontWeight: "bold", color: colors?.black }}>2</Text>
                            <Text style={{ alignSelf: "center", fontSize: 14 }}>Break</Text>
                        </View>

                        <View style={styles.whoesinouttext}>
                            <Text style={{ alignSelf: "center", fontSize: 22, fontWeight: "bold", color: colors?.black }}>1</Text>
                            <Text style={{ alignSelf: "center", fontSize: 14 }}>Out</Text>
                        </View>
                    </View>

                </View> */}

                    <View style={styles.barroot}>
                        <Text style={styles.todayattandancetext}>Tracked hours</Text>
                    </View>

                    <View style={styles.barchartroot}>
                        <View style={{ marginLeft: 15, overflow: "hidden" }}>
                            <BarChart
                                barWidth={15}
                                maxValue={24}
                                noOfSections={6}
                                barBorderRadius={6}
                                data={transformGraphData(data?.graph_data)}
                                yAxisThickness={0}
                                xAxisThickness={0}
                                initialSpacing={10}
                                spacing={20}
                                labelTextStyle={{ color: 'black' }}
                                yAxisLabelTexts={['0', '4', '8', '12', '16', '20', '24']}
                                showReferenceLine1
                                referenceLine1Position={24}
                                referenceLine1Config={{ color: 'gray', dashed: true }}
                                //   minHeight={1}// Ensures current day bar is visible even at 0 value
                            />
                        </View>

                    </View>



                    {/* <View style={styles.whoinoutroot}>
                    <Text style={styles.inouttext}>Upcoming Holiday's</Text>

                </View>

                <View style={styles.holidaysroot}>

                    <Text style={{ alignSelf: 'center', fontSize: 16, opacity: 0.5 }}>No Upcoming Holiday's</Text>

                </View> */}

                </ScrollView>
            </View>
        )


    } else {
        return (


            <View style={{ flex: 1, justifyContent: "center" }}>
                <ActivityIndicator size="large" color="#00ff" />

                <Text style={{ alignSelf: 'center', textAlign: 'center', fontWeight: 'bold', fontSize: 18 }}>Please Wait...</Text>
            </View>
        )
    }


}

export default Home

const styles = StyleSheet.create({
    header: {
        backgroundColor: colors?.blue,
        width: '100%',
        height: 80,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0
    },
    headerforios: {
        backgroundColor: colors?.blue,
        width: '100%',
        height: 100,
        borderBottomLeftRadius: 35,
        borderBottomRightRadius: 35,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6,
        // marginTop:50
    },
    profileimg: {
        width: 50,
        height: 50,
        // resizeMode: "contain",
        borderRadius: 25,
        // backgroundColor:'yellow'
    },

    logo: {
        width: 50,
        height: 50,
        resizeMode: "contain"
    },
    dot: {
        width: 15,
        height: 15,
        backgroundColor: colors?.orange,
        borderRadius: 20,
        alignSelf: "flex-end",
        marginRight: 68,
        marginTop: -12,
        borderWidth: 1,
        borderColor: colors?.blue
    },
    headermanage: {
        flexDirection: "row",
        justifyContent: 'space-around',
        marginTop: 12
    },
    headermanageios: {
        flexDirection: "row",
        justifyContent: 'space-around',
        marginTop: 35
    },
    hometext: {
        color: "#fff", fontSize: 20,

        marginTop: 12
    },
    dateint: {
        fontSize: 30,
        color: colors?.black,
        fontWeight: "bold"
    },
    monthandyear: {
        color: colors?.brown,
        // fontFamily: "serif",
        fontSize: 25,
        marginTop: 10,
        marginLeft: 5
    },
    weak: {
        fontSize: 18,
        // fontFamily: "monospace"
    },
    todatattandance: {
        width: '88%',
        height: 50,
        backgroundColor: colors?.white,
        alignSelf: 'center',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        borderWidth: 1,
        borderColor: '#85C1E9',
        justifyContent: 'center',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6,
        // flexDirection:''

    },
    barroot: {
        width: '88%',
        height: 50,
        backgroundColor: colors?.white,
        alignSelf: 'center',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        borderWidth: 1,
        borderColor: '#85C1E9',
        justifyContent: 'center',
        marginTop: 20,
        overflow: 'hidden',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6,

    },
    whoinoutroot: {
        width: '88%',
        height: 50,
        backgroundColor: colors?.white,
        alignSelf: 'center',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        borderWidth: 1,
        borderColor: '#85C1E9',
        justifyContent: 'space-between',
        flexDirection: "row",
        marginTop: 20,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6

    },
    todayattandancetext: {
        color: colors?.blue,

        marginLeft: 15,
    },
    todayattandancetext1: {
        color: colors?.blue,
        position: 'absolute',
        marginLeft: 170
    },
    inouttext: {
        color: colors?.blue,

        marginLeft: 15,
        marginTop: 13
    },
    speedometerroot: {
        alignSelf: 'center',
        width: '88%',
        height: 320,
        backgroundColor: colors?.white,
        marginTop: 1,
        margin: 5,
        borderBottomStartRadius: 30,
        borderBottomRightRadius: 30,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6

    },
    barchartroot: {
        alignSelf: 'center',
        width: '88%',
        height: 320,
        backgroundColor: colors?.white,
        marginTop: 1,
        // margin: 5,
        borderBottomStartRadius: 30,
        borderBottomRightRadius: 30,
        justifyContent: 'center',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6,
        marginBottom: 80

    },
    timeroot: {
        width: 150,
        height: 150,
        backgroundColor: "#fff",
        borderRadius: 90,
        alignSelf: 'center',
        marginTop: 100,
        justifyContent: 'center',
        position: 'absolute',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6


    },
    timetext: {
        fontSize: 18,
        color: colors?.blue,
        fontWeight: 'bold',
        alignSelf: 'center'
    },
    timecompletetext: {
        fontSize: 10,
        alignSelf: "center"
    },
    speedmetertime: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        // marginHorizontal: -95,
        margin: 10,
        marginTop: 10
    },
    speedmeter: {
        alignSelf: "center",
        marginTop: 30,
        position: "absolute"
    },
    clockinoutroot: {
        flexDirection: 'row',
        justifyContent: "space-around",
        marginHorizontal: -35,
    },
    clockintext: {
        fontSize: 14,
        color: colors?.blue,
        fontWeight: "bold",
        marginLeft: 5,
        alignSelf: "center"
    },
    clockintextdisable: {
        fontSize: 14,
        color: "#ABB2B9",
        fontWeight: "bold",
        marginLeft: 5,
        alignSelf: "center"
    },
    clockouttext: {
        fontSize: 14,
        fontWeight: "bold",
        marginLeft: 5,
        alignSelf: 'center',
        color: colors?.blue,
    },

    arrow: {
        width: 20,
        height: 20,
        resizeMode: "contain",
        marginRight: 10,
        tintColor: colors?.blue,
        marginTop: 12
    },
    inbreakoutroot: {
        alignSelf: 'center',
        width: '88%',
        height: 120,
        backgroundColor: colors?.white,
        marginTop: 1,
        margin: 5,
        borderBottomStartRadius: 30,
        borderBottomRightRadius: 30,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6

    },
    holidaysroot: {
        alignSelf: 'center',
        width: '88%',
        height: 70,
        backgroundColor: colors?.white,
        marginTop: 1,
        margin: 5,
        borderBottomStartRadius: 30,
        borderBottomRightRadius: 30,
        justifyContent: 'center',
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6,
        marginBottom: 80
    },
    whoesinouttext: {
        width: 70,
        height: 90,
        backgroundColor: "#fff",
        justifyContent: "center",
        borderRadius: 25,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 6
    },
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
    profileButton:{
        borderRadius:30,
        backgroundColor:'red'

    },
    
    successModal: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        // height:300
      },
      modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
        color: colors.blue,
        textAlign: 'center'
      },
      label: {
        fontSize: 16,
        color: colors.blue,
        marginBottom: 10,
        fontWeight: '500'
      },
      breakContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 10
      },
      breakButton: {
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        marginLeft:5,
        borderColor: colors.blue
      },
      activeText: {
        color: 'white'
      },
      inactiveText: {
        color: colors.blue
      },
      modalButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 30,
        // backgroundColor:'yellow'
      },
      cancelButton: {
        backgroundColor: colors.blue,
        marginRight: 10,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 15,
        height: 40,
        width: '30%',
        borderRadius: 10
      },
      submitButton: {
        backgroundColor:'green',
        marginLeft: 10,
        width: '30%',
        height: 40,
        alignItems: 'center', // Centers horizontally
        justifyContent: "center", // Centers vertically
        borderRadius: 10
      },
      buttonText: {
        color: 'white',
        fontWeight: '500',
        textAlign: 'center',
      }



})