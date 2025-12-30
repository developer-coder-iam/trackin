import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Platform, BackHandler, ActivityIndicator, FlatList } from 'react-native'
import { Calendar, LocaleConfig } from 'react-native-calendars';
import colors from '../../components/Colors';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../ApiBaseSetUp';


const TimeSheet = (props) => {
    const [selected, setSelected] = useState('');
    const [data, setData] = useState([]);
    const [viewcalender, setViewcalender] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    const currentDate = new Date();
    const currentDateString = currentDate.toISOString().split('T')[0];

    const togglePasswordVisibility = () => {
        setViewcalender(!viewcalender);
    };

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





    const hitapi = async (indx) => {

        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            current_date: indx
        }

        axios
            .post(API_BASE_URL + 'user/timesheet/data', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setData(res?.data?.data?.attendance_timesheet)
                    setShowLoader(false)
                }
            })

            .catch(error => {
                setShowLoader(false)
                // alert('We are facing some technical issues team is looking into it.')
            });
    }
    //  viewcalender ? true : false
    const renderItem = ({ item }) => {

        console.log(item)
        //console.log(item.TimeCompleted.minutes)

        return (
            <View style={styles.tracktimeroot}>

                <View>
                    <Text style={{ margin: 10, fontWeight: "500", color: colors?.black, fontWeight: "bold" }}>Tracked Time</Text>
                </View>

                <View style={{ flexDirection: 'row', margin: 10, justifyContent: 'space-between' }}>


                    <Text style={{ fontWeight: '500', }}>Clock In</Text>
                    <Text style={{ fontWeight: '500', marginRight: 120, }}>Clock Out</Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: -5 }}>

                    <Text style={{ fontWeight: '500', marginLeft: 10 }}>{item?.ClockIn_Time == null ? <Text>N/A</Text> : item?.ClockIn_Time}</Text>
                    <Text style={{ fontWeight: '500', marginRight: 135 }}>{item?.ClockOut_Time == undefined ? <Text>N/A</Text> : item?.ClockOut_Time}</Text>



                </View>

                <View style={{ flexDirection: 'row', margin: 10, justifyContent: 'space-between' }}>


                    <Text style={{ fontWeight: '500', }}>ShiftType</Text>
                    <Text style={{ fontWeight: '500', marginRight: 113, }}>Total Hours</Text>
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: -5 }}>

                    <Text style={{ fontWeight: '500', marginLeft: 10, fontSize: 15 }}>{item?.ShiftType}</Text>


                    {
                        item?.TimeCompleted?.hours == "00" && item?.TimeCompleted?.minutes == "00" ?

                            <Text style={{ marginRight: 145 }}>N/A</Text>
                            :
                            <Text style={{ fontWeight: '500', marginRight: 130 }}>{item?.TimeCompleted?.hours}H :  <Text>{item?.TimeCompleted?.minutes}M</Text></Text>


                    }

                </View>

            </View>

        )
    }




    return (
        <>
            <View style={{ flex: 1, }}>
                {
                    Platform.OS == 'android' ?
                        <View style={styles.header}>
                            <Text style={styles.headertext}>TimeSheets</Text>
                        </View>
                        :
                        <View style={styles.headerforios}>
                            <Text style={styles.headertextios}>TimeSheets</Text>
                        </View>


                }
                {/* Header part start >>>>>>>>>>>>>>>>> */}





                <ScrollView>

                    {
                        viewcalender ?
                            <View style={{
                                width: '90%',
                                height: 260,
                                backgroundColor: '#fff',
                                alignSelf: "center",
                                marginTop: -2,
                                borderBottomLeftRadius: 20,
                                borderBottomRightRadius: 20,
                                elevation: 6,
                                margin: 10,
                                borderTopStartRadius: 15,
                                borderTopRightRadius: 15,
                                shadowOffset: { width: 1, height: 1 },
                                shadowColor: '#566573',
                                shadowOpacity: 1.0
                            }}>




                                <Calendar
                                    maxDate={currentDateString}
                                    style={{ height: 14, }}

                                    headerStyle={{
                                        width: '100%',
                                        height: 90

                                    }}
                                    // hideExtraDays = {true}

                                    onDayPress={day => {
                                        hitapi(day.dateString);
                                    }}
                                    markedDates={{
                                        [selected]: { selected: true, disableTouchEvent: true, selectedDotColor: 'orange' }
                                    }}

                                />
                                {/* </View> */}

                                <View style={{
                                    width: '90%',
                                    height: 71,
                                    backgroundColor: '#fff',
                                    alignSelf: 'center',
                                    marginTop: 8,
                                    marginTop: 172,


                                }}>
                                    <TouchableOpacity onPress={togglePasswordVisibility}>
                                        <View style={{ marginTop: 15 }}>
                                            <Text style={styles.caltext}>View Calender</Text>
                                            <Image
                                                style={styles.uparrow}
                                                source={require('../../assets/down-arrow.png')}
                                            />
                                        </View>
                                    </TouchableOpacity>

                                </View>

                            </View>



                            :


                            <View style={{ marginTop: -22 }}>
                                <Calendar
                                    maxDate={currentDateString}
                                    style={{
                                        // borderWidth: 1,
                                        borderColor: 'gray',
                                        height: 370,
                                        marginTop: 20,
                                        borderBottomLeftRadius: 20,
                                        borderBottomRightRadius: 20,

                                        width: '90%',
                                        alignSelf: "center",
                                        elevation: 6,
                                        margin: 10,
                                        shadowOffset: { width: 1, height: 1 },
                                        shadowColor: '#566573',
                                        shadowOpacity: 1.0



                                    }}
                                    hideExtraDays={true}
                                    // showSixWeeks={true}

                                    onDayPress={day => {

                                        hitapi(day.dateString);
                                    }}


                                    markedDates={{
                                        [selected]: { selected: true, disableTouchEvent: true, selectedDotColor: 'orange', }
                                    }}

                                />

                                <TouchableOpacity onPress={togglePasswordVisibility}>
                                    <View style={{ marginTop: -60 }}>
                                        <Text style={styles.caltext}>Hide</Text>
                                        <Image
                                            style={styles.uparrow}
                                            source={require('../../assets/up-arrow.png')}
                                        />
                                    </View>
                                </TouchableOpacity>


                            </View>



                    }


                    {/* hi */}
                    <View style={{ flex: 1, marginBottom: 100 }}>

                        <FlatList
                            data={data}
                            keyExtractor={(item) => item.id}
                            renderItem={renderItem}
                            ListEmptyComponent={
                                <View style={styles.emptyContainer}>
                                    {
                                        showLoader == true ?
                                        <ActivityIndicator size="large" color="#00ff" />
                                        :
                                        <Text style={{ alignSelf: "center", textAlign: "center", marginTop: 20, fontWeight:'bold', letterSpacing:1 }}>
                                        No data available. Please click on a date.</Text>

                                    }
                                  
                                </View>
                            }

                        />
                    </View>

                    {/* hello */}


                </ScrollView>

            </View>
        </>
    )
}

export default TimeSheet

const styles = StyleSheet.create({
    uparrow: {
        width: 18,
        height: 18,
        resizeMode: "contain",
        alignSelf: 'center',
        tintColor: colors?.blue
    },
    caltext: {
        alignSelf: 'center',
        color: colors?.blue,
        fontSize: 15,
        fontWeight: '500'
    },
    tracktimeroot: {
        width: '90%',
        height: 180,
        backgroundColor: '#fff',
        alignSelf: 'center',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 10,
        borderBottomStartRadius: 20,
        borderBottomRightRadius: 20,
        margin: 10,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        elevation: 4,
        borderWidth: 1,
        borderColor: 'grey'

    },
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


})
