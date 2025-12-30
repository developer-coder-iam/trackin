import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, TextInput, Platform, BackHandler, ActivityIndicator, FlatList, Button, useColorScheme } from 'react-native';
import colors from '../../components/Colors';
import Modal from "react-native-modal";
import { isEmpty } from 'lodash'
import Dropdown from '../../components/CustomDropDown/DropDown';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { API_BASE_URL } from '../../ApiBaseSetUp';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';



const genderArr = [
    {
        id: 1,
        title: 'Annual',
    },
    {
        id: 2,

        title: 'Medical Appointmemnt',
    },
    {
        id: 3,

        title: 'Others',
    },

];
const superdata = [
    {
        id: 1,
        title: 'Sunil',
    },
    {
        id: 2,

        title: 'Rahul Yadav',
    },
    {
        id: 3,

        title: 'Prakesh',
    },

];



const Approval = (props) => {

const isDarkMode = useColorScheme() === 'dark';

    const [open, setOpen] = useState(false);
    const [value, setValue] = useState(null);
    const [isModalVisible, setModalVisible] = useState(false);
    const [isModalVisibleto, setModalVisibleto] = useState(false);
    const [date, setDate] = useState('')
    const [Gender, setGender] = useState('');
    const [supervi, setsupervi] = useState('');
    const [selected, setSelected] = useState('');
    const [comment, setComment] = useState('');
    const [selectedto, setSelectedto] = useState('');
    const [showLoader, setShowLoader] = useState(false);
    const [datalist, setDatalist] = useState([])
    const isFocused = useIsFocused();
    const [supervisor, setsupervisor] = useState([]);



    const [status, setStatus] = useState(0);

    const filteredItems = datalist.filter(item => item.ApproveStatus === status);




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

    const [inputHeight, setInputHeight] = useState(50);
    const [viewcalender, setViewcalender] = useState(false);


    const togglePasswordVisibility = () => {
        setViewcalender(!viewcalender);
    };

    const handleContentSizeChange = (event) => {
        setInputHeight(event.nativeEvent.contentSize.height);
    };


    const toggleModal = () => {
        setModalVisible(!isModalVisible);
    };
    const toggleModalto = () => {
        setModalVisibleto(!isModalVisibleto);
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
                    // alert(res?.data?.message)
                }
            })

            .catch(error => {
                //  setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }

    useEffect(() => {
        supervisorlist()
    }, [])

    const datasuper = supervisor?.map(item => ({
        title: item?.name,
        id: item?.id,
    }));

    const fetchlist = async () => {

        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');

        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };
        axios
            .get(API_BASE_URL + 'user/get/leave/list', config)
            .then(res => {

                if (res?.data?.success === true) {
                    setShowLoader(false)

                    setDatalist(res?.data?.data)
                }
            })

            .catch(error => {
                setShowLoader(false)
                //alert('We are facing some technical issues team is looking into it.')
            });
    }

    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            fetchlist()
        });
        return focusHandler;
    }, [props]);

    const hitapi = async () => {

        if (Gender == '') {
            alert('Please select leave type.')
            return;
        }
        if (supervi == '') {
            alert('Please select supervisor.')
            return;
        }
        if (selected == '') {
            alert('Please select From Date.')
            return;
        }
        if (selectedto == '') {
            alert('Please select To Date.')
            return;
        }
        if (comment == '') {
            alert('Please write your comment.')
            return;
        }

        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body =

        {
            LeaveTypeId: Gender,
            LeaveFromDate: selected,
            LeaveToDate: selectedto,
            Note: comment,
            SupervisorId: supervi
        }
        axios
            .post(API_BASE_URL + 'user/save/leave/request', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    alert(res?.data?.message)
                    togglePasswordVisibility()
                    setShowLoader(false)
                    fetchlist()
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }


    // // const handleFilter = (statusCode) => {
    //     const filteredData = datalist.filter(item => item.ApproveStatus === statusCode)
    //     setFilteredData(filteredData);
    //     setCurrentStatus(statusCode);
    // // };


    const Item = ({ item, }) => {

        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            const date = new Date(dateString);
            const formattedDate = new Intl.DateTimeFormat('en-US', options).format(date);
            return formattedDate;
        }

        // Example usage
        const formattedDate = formatDate(item?.created_at.substring(0, 10)); // Replace '2023-05-21' with your desired date
        let ob = {
            LeaveId: item?.id,
            LeaveTypeId: item?.LeaveTypeId,
        }

        const navigatescr = () => {
            if (item?.ApproveStatus == "2") {
                props.navigation.navigate('UpdateLeaveStaff', {
                    Alldata: ob
                })
            } else {
                null
            }

        }
        return (

            <>
                <View key={item.id} style={{ flex: 1, marginBottom: 5, marginTop: 5 }}>


                    <TouchableOpacity activeOpacity={0.5} onPress={navigatescr}>

                        <View style={{
                            width: '95%', backgroundColor: '#fff', alignSelf: 'center', marginTop: 2, borderRadius: 5, elevation: 4, shadowOffset: { width: 1, height: 1 },
                            shadowColor: '#566573',
                            shadowOpacity: 1.0,
                            borderWidth: 0.5, borderColor: 'blue'
                        }}>
                            {
                                item?.ApproveStatus == "0" ?
                                    <View style={{ width: 50, height: 18, backgroundColor: 'orange', alignSelf: 'flex-end', justifyContent: 'center', borderBottomStartRadius: 2, borderTopRightRadius: 5 }}>
                                        <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Pending</Text>
                                    </View>

                                    : item?.ApproveStatus == "1"

                                        ?
                                        <View style={{ width: 50, height: 18, backgroundColor: 'green', alignSelf: 'flex-end', justifyContent: 'center', borderBottomStartRadius: 2, borderTopRightRadius: 5 }}>
                                            <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Approved</Text>
                                        </View>
                                        : item?.ApproveStatus == "2"
                                            ?

                                            <View style={{ width: 50, height: 18, backgroundColor: 'red', alignSelf: 'flex-end', justifyContent: 'center', borderBottomStartRadius: 2, borderTopRightRadius: 5 }}>
                                                <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Rejected</Text>
                                            </View>

                                            : null
                            }

                            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: -4, }}>
                                <Text style={{ color: '#000', letterSpacing: 2 }}>Leave Type:</Text>
                                <Text style={{ color: '#000', letterSpacing: 2 }}>Date:</Text>
                            </View>

                            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 5 }}>
                                <Text style={{ color: 'green', letterSpacing: 1, fontSize: 12, fontWeight: 'bold' }}>{item?.LeaveTypeName == null ? <Text>No data found</Text> : item?.LeaveTypeName}</Text>
                                <Text style={{ color: colors?.orange, fontSize: 12, fontWeight: 'bold', }}>{formattedDate}</Text>
                            </View>
                            {
                                item?.RejectReason == null ? null :
                                    <Text style={{ alignSelf: "center", padding: 10, color: "green" }}> <Text style={{ fontWeight: "bold", color: '#000' }}>Comments:-</Text> {item?.RejectReason}
                                    </Text>
                            }



                        </View>
                    </TouchableOpacity>
                </View>



            </>
        );
    }

    return (
        <View style={{ flex: 1, marginBottom: 50 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={styles.headertext}>Approval</Text>
                    </View>
                    :
                    <View style={styles.headerforios}>
                        <Text style={styles.headertextios}>Approval</Text>
                    </View>


            }
            {/* Header part start >>>>>>>>>>>>>>>>> */}
            {/* Header part end >>>>>>>>>>>>>>>>> */}


            <ScrollView>

                {
                    viewcalender ?
                        <View style={styles.leaveformroot}>
                            <Text style={styles.applyforleavetext}> Apply for leave</Text>

                            <View style={styles.droproot}>
                                <Text style={styles.selectleavetypetext}>Select Leave Type</Text>

                                <Dropdown
                                    options={genderArr}
                                    onSelect={text => setGender(text.id)}
                                    headerTilte={'Select Leave Type'}
                                    placeholderText={isEmpty(Gender) ? 'Select Leave Type' : Gender}
                                    placeHolderTextStyle={
                                        isEmpty(Gender) ? { color: '#D3D3D3' } : { color: 'black' }
                                    }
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



                            <View style={styles.droproot}>
                                <Text style={styles.selectleavetypetext}>Select Reporting Manager</Text>

                                <Dropdown
                                    options={datasuper}
                                    onSelect={text => setsupervi(text.id)}
                                    headerTilte={'Select Reporting Manager'}
                                    placeholderText={isEmpty(supervi) ? 'Select Reporting Manager' : supervi}
                                    placeHolderTextStyle={
                                        isEmpty(supervi) ? { color: '#D3D3D3' } : { color: 'black' }
                                    }
                                />

                            </View>

                            <Text style={styles.selectdatetext}>Select Date</Text>


                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginHorizontal: 18 }}>

                                <View style={{ width: 130, height: 45, borderWidth: 1, borderColor: '#000', borderRadius: 5, justifyContent: 'center' }}>
                                    <TouchableOpacity onPress={toggleModal}>
                                        <View style={{ flexDirection: 'row', alignSelf: 'center', }}>

                                            <Text style={{ fontSize: 16, fontWeight: "500", color: '#000', marginHorizontal: 5 }}>{selected == '' ? <Text>From date</Text> : selected}</Text>

                                            <Image
                                                style={styles.calimg}
                                                source={require('../../assets/calendar.png')}
                                            />

                                        </View>
                                    </TouchableOpacity>

                                </View>
                                <TouchableOpacity onPress={toggleModalto}>

                                    <View style={{ width: 130, height: 45, borderWidth: 1, borderColor: '#000', borderRadius: 5, justifyContent: 'center' }}>
                                        <View style={{ flexDirection: 'row', alignSelf: 'center', }}>

                                            <Text style={{ fontSize: 16, fontWeight: "500", color: '#000', marginHorizontal: 5 }}>{selectedto == '' ? <Text>To date</Text> : selectedto}</Text>

                                            <Image
                                                style={styles.calimg}
                                                source={require('../../assets/calendar.png')}
                                            />

                                        </View>

                                    </View>
                                </TouchableOpacity>

                            </View>


                            <View>
                                <Text style={styles.resionforleavetext}>Reason for leave</Text>

                            </View>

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

                            </View>

                            <View style={styles.btndirectionroot}>

                                <TouchableOpacity onPress={togglePasswordVisibility}>

                                    <View style={styles.canbtnroot}>
                                        <Text style={styles.canbtntext}>Cancel</Text>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={hitapi}>
                                    <View style={styles.applybtnroot}>
                                        <Text style={styles.applytext}>Apply</Text>
                                    </View>
                                </TouchableOpacity>

                            </View>
                        </View>

                        :
                        <TouchableOpacity activeOpacity={1} onPress={togglePasswordVisibility}>
                            <View style={{ width: '88%', height: 50, borderWidth: 2, borderColor: colors?.blue, alignSelf: 'center', marginTop: 25, borderRadius: 15, justifyContent: 'center', backgroundColor: '#fff', elevation: 6 }}>
                                <Text style={{ alignSelf: 'center', fontSize: 18, fontWeight: "bold", color: colors?.blue, }}> Apply for leave</Text>

                            </View>
                        </TouchableOpacity>

                }

                <View style={styles.myleaveroot}>
                    <Text style={{ fontSize: 18, margin: 16, fontWeight: 'bold', color: "#404040" }}>My Leave </Text>

                    {/* line>>>> */}
                    <View style={{ width: '100%', borderWidth: 0.2, borderColor: "#D5D8DC", height: 1, backgroundColor: "#D5D8DC", }}>

                    </View>

                    <View style={{ flexDirection: "row", justifyContent: 'space-around', margin: 10 }}>
                        <TouchableOpacity onPress={() => setStatus(0)}>
                            <View>
                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: 'orange' }}>Pending</Text>
                            </View>
                        </TouchableOpacity>

                        {/* line */}
                        <View style={{ width: 1, height: 25, backgroundColor: '#D5D8DC' }}>

                        </View>
                        {/* line */}
                        <TouchableOpacity onPress={() => setStatus(1)}>
                            <View>
                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: 'green' }}>Approved</Text>
                            </View>
                        </TouchableOpacity>
                        {/* line */}
                        <View style={{ width: 1, height: 25, backgroundColor: '#D5D8DC' }}>

                        </View>
                        {/* line */}

                        <TouchableOpacity onPress={() => setStatus(2)}>
                            <View>
                                <Text style={{ fontWeight: 'bold', fontSize: 16, color: 'red' }}>Rejected</Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={{ width: '100%', borderWidth: 0.2, borderColor: "#D5D8DC", height: 1, backgroundColor: "#D5D8DC" }}>
                    </View>

                    {/* cards ????????????????????????????????????????????????????????*/}


                    {/* body */}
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
                                //  marginTop: -100
                            }}>
                            <View
                                style={{
                                    height: 70,
                                    width: 70,
                                    // backgroundColor: '#EBF5FB',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    borderRadius: 10
                                }}>
                                <ActivityIndicator color={colors?.blue} size={'large'} />
                            </View>
                        </View>
                    )}
                    <View style={{ flex: 1, marginBottom: 4 }}>

                        <FlatList
                            data={filteredItems}

                            nestedScrollEnabled
                            renderItem={item => Item(item)}
                            keyExtractor={item => item.id.toString()}

                            numColumns={1}
                            ListEmptyComponent={() => <Text style={{ alignSelf: "center" }}>No Data found</Text>}

                        />
                    </View>

                    {/* body end>>>>>> */}



                    {/* cards end *????????????????????????????????????????????????????????????????/}




                    {/* modal part ??????????? start for from date */}
                    <Modal isVisible={isModalVisible}>
                        <View>

                            <Calendar
                                style={{
                                    borderColor: 'gray',
                                    height: 370,
                                    marginTop: 20,
                                    borderBottomLeftRadius: 20,
                                    borderBottomRightRadius: 20,
                                    borderTopStartRadius: 20,
                                    borderTopEndRadius: 20,
                                    width: '90%',
                                    alignSelf: "center",
                                    elevation: 6,
                                    margin: 10,
                                    shadowOffset: { width: 1, height: 1 },
                                    shadowColor: '#566573',
                                    shadowOpacity: 1.0
                                }}
                                hideExtraDays={true}
                                onDayPress={day => {

                                    setSelected(day.dateString, toggleModal());
                                }}
                                markedDates={{
                                    [selected]: { selected: true, disableTouchEvent: true, selectedDotColor: 'orange', }
                                }}
                            />
                        </View>
                    </Modal>

                    {/* modal part ??????????? start from */}

                    <Modal isVisible={isModalVisibleto}>
                        <View>

                            <Calendar
                                style={{
                                    borderColor: 'gray',
                                    height: 370,
                                    marginTop: 20,
                                    borderBottomLeftRadius: 20,
                                    borderBottomRightRadius: 20,
                                    borderTopStartRadius: 20,
                                    borderTopEndRadius: 20,
                                    width: '90%',
                                    alignSelf: "center",
                                    elevation: 6,
                                    margin: 10,
                                    shadowOffset: { width: 1, height: 1 },
                                    shadowColor: '#566573',
                                    shadowOpacity: 1.0
                                }}
                                hideExtraDays={true}
                                onDayPress={day => {

                                    setSelectedto(day.dateString, toggleModalto());
                                }}
                                markedDates={{
                                    [selectedto]: { selected: true, disableTouchEvent: true, selectedDotColor: 'orange', }
                                }}
                            />
                        </View>
                    </Modal>

                    {/* modal part ??????????? start from */}


                </View>



            </ScrollView>
        </View>

    )
}

export default Approval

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
    myleaveroot: {
        alignSelf: 'center',
        width: '90%',
        height: 600,
        backgroundColor: colors?.white,
        marginTop: 1,
        elevation: 4,
        margin: 5,
        borderBottomStartRadius: 20,
        borderBottomRightRadius: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        marginTop: 30,
        elevation: 6,
        marginBottom: 80,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
    },
    dummy: {
        resizeMode: 'contain',
        width: '100%',
        height: 200
    },
    dummy1: {
        resizeMode: 'contain',
        width: '100%',
        height: 200,
        marginTop: -12
    },
    leaveformroot: {
        alignSelf: 'center',
        width: '90%',
        height: '48%',
        backgroundColor: colors?.white,
        marginTop: 1,
        elevation: 4,
        margin: 5,
        borderBottomStartRadius: 30,
        borderBottomRightRadius: 30,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        marginTop: 30,
        elevation: 6,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0


    },
    arrowdown: {
        resizeMode: 'contain',
        width: 15,
        height: 15,
        marginTop: 15,
        marginRight: 10
    },
    textInput: {
        // borderWidth: 1,
        borderColor: 'gray',
        // padding: 10,
        fontSize: 16,
        textAlignVertical: 'top',
        margin: 10
    },

    applyforleavetext: {
        alignSelf: 'center',
        fontSize: 22,
        fontWeight: "bold",
        color: colors?.blue,
        marginTop: 20
    },
    droproot: {
        width: '90%',
        alignSelf: 'center',
        marginTop: 20
    },
    selectleavetypetext: {
        fontSize: 18,
        marginBottom: 10,
        color: "#000",
        fontWeight: "bold"
    },
    selectdatetext: {
        fontSize: 18,
        color: "#404040",
        marginLeft: 20,
        marginTop: 15,
        color: "#000",
        fontWeight: 'bold'
    },
    dateboxroot: {
        width: '90%',
        height: 50,
        borderWidth: 1,
        borderColor: "#7F7F7F",
        alignSelf: 'center',
        borderRadius: 10,
        marginTop: 10
    },
    daterootitem: {
        flexDirection: 'row',
        justifyContent: "space-between",
    },
    selecteddate: {
        marginTop: 12,
        marginLeft: 10
    },
    resionforleavetext: {
        fontSize: 18,
        color: "#404040",
        marginLeft: 20,
        marginTop: 15,
        color: "#000",
        fontWeight: 'bold'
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
    btndirectionroot: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 25
    },
    applybtnroot: {
        width: 130, height: 45, backgroundColor: colors?.blue, borderRadius: 10, justifyContent: "center", borderWidth: 1
    },
    applytext: {
        color: "#fff", fontSize: 20, fontWeight: "bold", alignSelf: 'center'
    },
    canbtnroot: {
        width: 130,
        height: 45,
        borderRadius: 10,
        justifyContent: "center",
        borderWidth: 1
    },
    canbtntext: {
        color: colors?.blue, fontSize: 20, fontWeight: "bold", alignSelf: 'center'
    },
    calimg: {
        width: 20,
        height: 20,
        resizeMode: 'contain'
    }


})
