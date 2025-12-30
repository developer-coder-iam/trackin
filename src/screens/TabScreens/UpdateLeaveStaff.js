
import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, TextInput, Platform, BackHandler, ActivityIndicator, FlatList, useColorScheme} from 'react-native';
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
        title: 'Annual Leave',
    },
    {
        id: 2,

        title: 'Medical Appointmemnt Leave',
    },
    {
        id: 3,

        title: 'Unpaid Leave',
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



const UpdateLeaveStaff = (props) => {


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
            LeaveId: props?.route?.params?.Alldata?.LeaveId,
            LeaveTypeId: props?.route?.params?.Alldata?.LeaveTypeId,
            LeaveFromDate: selected,
            LeaveToDate: selectedto,
            Note: comment,
            SupervisorId: supervi

        }
        axios
            .post(API_BASE_URL + 'user/update/leave/request', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    alert(res?.data?.message)
                    setShowLoader(false)
                    props.navigation.navigate('Approval')
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }


    return (
        <View style={{ flex: 1, marginBottom: 0 }}>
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
                        <Text style={styles.selectleavetypetext}>Select Supervisor</Text>

                        <Dropdown
                            options={superdata}
                            onSelect={text => setsupervi(text.id)}
                            headerTilte={'Select Supervisor'}
                            placeholderText={isEmpty(supervi) ? 'Select Supervisor' : supervi}
                            placeHolderTextStyle={
                                isEmpty(supervi) ? { color: '#D3D3D3' } : { color: 'black' }
                            }
                        />

                    </View>

                    <Text style={styles.selectdatetext}>Select Date</Text>


                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 10 }}>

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

                        <TouchableOpacity onPress={() => props.navigation.navigate('Approval')}>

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



                <View>

                    {/* cards ????????????????????????????????????????????????????????*/}

                    {/* body */}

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

export default UpdateLeaveStaff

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
        height: '95%',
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
        shadowOpacity: 1.0,
        marginBottom: 50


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

