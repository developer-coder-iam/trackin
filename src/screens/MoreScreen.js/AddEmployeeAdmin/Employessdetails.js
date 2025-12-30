import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, TextInput, BackHandler, ActivityIndicator,useColorScheme } from 'react-native'
import colors from '../../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../../ApiBaseSetUp';
import axios from 'axios';
import { ScrollView } from 'react-native-gesture-handler';
import Modal from "react-native-modal";
import { CheckBox } from 'react-native-elements';
import DropDownPicker from 'react-native-dropdown-picker';
import { Dropdown } from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/dist/AntDesign';



const Employessdetails = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [datalist, setDatalist] = useState([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [desig, setDesig] = useState('')
    const [isModalVisiblebeneficial, setModalVisiblebeneficial] = useState(false);
    const [showLoader, setShowLoader] = useState(false);
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState();
    const [profile, setProfile] = useState('');



    const [checked1, setChecked1] = useState(false);
    const [checked2, setChecked2] = useState(false);
    const [checked3, setChecked3] = useState(false);






    const data = [
        { label: 'Employee', value: 1 },
        { label: 'Supervisor', value: 2 },
        { label: 'Duity Manager', value: 3 },
        { label: 'Management', value: 4 },
        { label: 'Operation Manager', value: 5 },

    ];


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



    const ModalOpen = () => {
        setModalVisiblebeneficial(!isModalVisiblebeneficial)
    }


    useEffect(() => {
        fetchlist()
    }, [])

    const staffid = props?.route.params?.emid


    const fetchlist = async () => {

        setShowLoader(true)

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
                    setShowLoader(false)
                    setName(res?.data?.data?.name)
                    setEmail(res?.data?.data?.email)
                    setPhone(res?.data?.data?.phone)
                    setDesig(res?.data?.data?.designation)
                    setDatalist(res?.data)
                    setChecked1(res?.data?.data?.terminals[0])
                    setChecked2(res?.data?.data?.terminals[1])
                    setChecked3(res?.data?.data?.terminals[2])
                    setValue(res?.data?.data?.role_id)
                    setProfile(res?.data?.data?.ProfileImage)
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }

    const Updatedetails = async () => {

        setShowLoader(true)

        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };


        const body = {

            user_id: datalist?.data?.id,
            name: name,
            email: email,
            phone: phone,
            terminals: [checked1 == false ? "" : 1, checked2 == false ? "" : 2, checked3 == false ? "" : 3],
            role_id: datalist?.data?.role_id,
            designation: desig,
            device_id: "IqxEGE6qzHlkj2ZRGWaVnUIzOoejl"
        }
        axios
            .post(API_BASE_URL + 'user/update/staff/profile', body, config)
            .then(res => {
                setShowLoader(false)

                if (res?.data?.success === true) {
                    props.navigation.navigate('AddEmployee')
                    alert(res?.data?.message)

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

                    <View style={{ width: '100%', height: 200, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6 }}>
                        <TouchableOpacity onPress={ModalOpen}>
                            <Text>Modal close</Text>
                        </TouchableOpacity>

                    </View>
                </Modal>
            </View>


            {/* modal added end  */}
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>{datalist?.data?.name}</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Employee's Details</Text>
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
                    source={{ uri: profile == null ? 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' : 'https://attendance.pyrexapps.com/storage/app/public/selfies/' + profile }} />

                {/* input boxes */}
                {/* loader start>>>> */}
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
                <Text style={{ fontSize: 18, marginLeft: 20, color: '#000', fontWeight: "500", marginTop: 20 }}>Name</Text>
                <View style={{ borderWidth: 1, width: '90%', alignSelf: 'center', height: 50, marginTop: 30, justifyContent: 'center', borderRadius: 5, borderColor: '#999999', marginTop: 5 }}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/pr.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter Name'
                            onChangeText={text => setName(text)}
                            value={name}
                            editable={true}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />


                    </View>

                </View>

                {/* input boxes */}
                {/* input boxes */}
                <Text style={{ fontSize: 18, marginLeft: 20, color: '#000', fontWeight: "500", marginTop: 20 }}>Email</Text>
                <View style={{ borderWidth: 1, width: '90%', alignSelf: 'center', height: 50, marginTop: 30, justifyContent: 'center', borderRadius: 5, borderColor: '#999999', marginTop: 5 }}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/mai.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter email'
                            onChangeText={text => setEmail(text)}
                            value={email}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 

                        />


                    </View>

                </View>


                {/* input boxes */}
                {/* input boxes */}
                <Text style={{ fontSize: 18, marginLeft: 20, color: '#000', fontWeight: "500", marginTop: 20 }}>Phone</Text>
                <View style={{ borderWidth: 1, width: '90%', alignSelf: 'center', height: 50, marginTop: 30, justifyContent: 'center', borderRadius: 5, borderColor: '#999999', marginTop: 5 }}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/telephone.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter Phone'
                            onChangeText={text => setPhone(text)}
                            value={phone}
                            maxLength={12}
                            editable={true}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 

                        />


                    </View>

                </View>



                {/* input boxes */}
                {/* input boxes */}
                <Text style={{ fontSize: 18, marginLeft: 20, color: '#000', fontWeight: "500", marginTop: 20 }}>Designation</Text>
                <View style={{ borderWidth: 1, width: '90%', alignSelf: 'center', height: 50, marginTop: 30, justifyContent: 'center', borderRadius: 5, borderColor: '#999999', marginTop: 5 }}>
                    <View style={{ flexDirection: 'row' }}>
                        <Image
                            style={styles.editproimg}
                            source={require('../../../assets/job.png')}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder='Enter Designation'
                            onChangeText={text => setDesig(text)}
                            value={desig}
                            editable={true}

                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />


                    </View>

                </View>

                <View style={{ width: '90%', alignSelf: "center", marginTop: 20, marginBottom: 10, }}>
                    <View>


                        <Dropdown
                            style={styles.textInput}
                            placeholderStyle={styles.placeholderStyle}
                            selectedTextStyle={styles.selectedTextStyle}
                            inputSearchStyle={styles.inputSearchStyle}
                            iconStyle={styles.iconStyle}
                            data={data}
                            search
                            maxHeight={300}
                            labelField="label"
                            valueField="value"
                            placeholder="Select item"
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                            searchPlaceholder="Search..."
                            value={value}
                            onChange={item => {
                                setValue(item.value);
                            }}
                            renderLeftIcon={() => (
                                <AntDesign style={styles.icon} color="black" name="Safety" size={20} />
                            )}
                        />

                    </View>


                </View>




                {/* input boxes */}
                <View style={{ width: '95%', alignSelf: 'center', marginBottom: 20, marginTop: 10 }}>
                    <CheckBox
                        title="Terminal-2"
                        checked={checked1}
                        onPress={() => setChecked1(!checked1)}
                        style={{ width: '95%' }}
                    />
                    <CheckBox
                        title="Terminal-3"
                        checked={checked2}
                        onPress={() => setChecked2(!checked2)}
                    />
                    <CheckBox
                        title="Terminal-4"
                        checked={checked3}
                        onPress={() => setChecked3(!checked3)}
                    />
                </View>




            </ScrollView>

            {/* <TouchableOpacity onPress={() => props.navigation.navigate('AddEmployee')}> */}
            <TouchableOpacity onPress={Updatedetails}>
                <View style={{ width: '90%', height: 50, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                    <Text style={{ color: "#fff", fontSize: 16, alignSelf: 'center', fontWeight: 'bold' }}>SUBMIT CHANGES</Text>

                </View>
            </TouchableOpacity>



        </View>
    )
}

export default Employessdetails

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
    textInput: {
        height: 50,
        width: "100%",
        borderRadius: 6,
        paddingHorizontal: 16,
        marginTop: 5,
        color: "Gray",
        fontFamily: "Roboto-Medium",
        letterSpacing: 1, fontSize: 13,
        backgroundColor: "#F1F1F1",
        borderWidth: 1,
        borderColor: '#999999'
    },

    dropdown: {
        margin: 16,
        height: 50,
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
    },
    icon: {
        marginRight: 5,
    },
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItem: {
        flex: 1,
        fontSize: 16,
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
})
