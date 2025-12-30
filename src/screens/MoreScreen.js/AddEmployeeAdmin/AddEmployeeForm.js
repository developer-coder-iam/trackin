import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput, Platform, ActivityIndicator, BackHandler,useColorScheme } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import colors from '../../../components/Colors'
import { CheckBox } from 'react-native-elements';
import axios from 'axios';
import { API_BASE_URL } from '../../../ApiBaseSetUp';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isEmpty } from 'lodash'
import Dropdown from '../../../components/CustomDropDown/DropDown';
import { err } from 'react-native-svg/lib/typescript/xml';



const dataarr = [
    {
        id: 1,
        title: 'Employee',
    },
    {
        id: 2,

        title: 'Supervisor',
    },
    {
        id: 3,

        title: 'Duity Manager',
    },
    {
        id: 4,

        title: 'Management',
    },
    {
        id: 5,

        title: 'Operation Manager',
    },


];

const AddEmployeeForm = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    const [checked1, setChecked1] = useState(false);
    const [checked2, setChecked2] = useState(false);
    const [checked3, setChecked3] = useState(false);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [designation, setDesignation] = useState('');
    const [password, setPassword] = useState('');
    const [confirmpassword, setConfirmpassword] = useState('');
    const [showLoader, setShowLoader] = useState(false);
    const [newdropdown, setNewdropdown] = useState('');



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



    const handleCheckBox1 = () => {
        setChecked1(!checked1);
    };

    const handleCheckBox2 = () => {
        setChecked2(!checked2);
    };

    const handleCheckBox3 = () => {
        setChecked3(!checked3);
    };

    // const handleValidation = () => {
    //     if (!checked1 && !checked2 && !checked3) {
    //         Alert.alert('Please select at least one Terminal');
    //     }
    // };



    // check box conditions

    const AddEmployes = async () => {

        if (name == '') {
            alert('Please enter full name !')
            return;
        }

        if (email == '') {
            alert('Please enter email !')
            return;
        }
        if (mobile == '') {
            alert('Please enter mobile number !')
            return;
        }
        if (designation == '') {
            alert('Please enter designation !')
            return;
        }
        if (newdropdown == '') {
            alert('Please select Role !')
            return;
        }
        if (password == '') {
            alert('Please enter password !')
            return;
        }
        if (confirmpassword == '') {
            alert('Please enter confirm password !')
            return;
        }
        if (!handleCheckBox1 && !handleCheckBox2 && !handleCheckBox3) {
            alert('Please select at least one Terminals')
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
            name: name,
            email: email,
            phone: mobile,
            designation: designation,
            password: password,
            confirm_password: confirmpassword,
            terminals: [checked1 == false ? "" : 1, checked2 == false ? "" : 2, checked3 == false ? "" : 3],
            role_id: newdropdown,
            device_id: "IqxEGE6qzHlkj2ZRGWaVnUIzOoejl"
        }
        axios
            .post(API_BASE_URL + 'user/register', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    props.navigation.navigate('AddEmployee')
                    setShowLoader(false)
                    alert(res?.data?.message)
                }
            })

            .catch(err => {
                setShowLoader(false)
            });
    }


    return (
        <View style={{ flex: 1 }}>

            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Add Employee's</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Add Employee's</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            <ScrollView>
                {/* Header part end >>>>>>>>>>>>>>>>> */}
                <View style={
                    styles.cardmasterroot
                }>
                    {/* <ScrollView> */}

                    <Text style={styles.addemptext}>Add Employee</Text>

                    <View style={{ width: '90%', alignSelf: 'center', marginTop: 20 }}>

                        <TextInput
                            style={styles.input}
                            onChangeText={setName}
                            value={name}
                            placeholder="Full Name"
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        // keyboardType="numeric"
                        />

                    </View>

                    <View style={{ width: '90%', alignSelf: 'center' }}>

                        <TextInput
                            style={styles.input}
                            onChangeText={setEmail}
                            value={email}
                            placeholder="Email Address"
                            keyboardType='email-address'
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />

                    </View>

                    <View style={{ width: '90%', alignSelf: 'center' }}>

                        <TextInput
                            style={styles.input}
                            onChangeText={setMobile}
                            value={mobile}
                            placeholder="Mobile Number"
                            keyboardType="numeric"
                            maxLength={10}
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />

                    </View>

                    <View style={{ width: '90%', alignSelf: 'center' }}>

                        <TextInput
                            style={styles.input}
                            onChangeText={setDesignation}
                            value={designation}
                            placeholder="Designation"
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />

                    </View>


                    {/* role dropdown>>>>>>>> */}

                    <View style={{ width: '85%', alignSelf: 'center', marginBottom: 12 }}>
                        <Dropdown
                            options={dataarr}
                            onSelect={text => setNewdropdown(text.id)}
                            headerTilte={'Select Role Type'}
                            placeholderText={isEmpty(newdropdown) ? 'Select Role Type' : newdropdown}
                            placeHolderTextStyle={
                                isEmpty(newdropdown) ? { color: '#D3D3D3' } : { color: 'black' }
                            }
                            style={{ height: 20 }}
                        />
                    </View>





                    {/* role dropdown>>>>>>>> end */}


                    <View style={{ width: '90%', alignSelf: 'center' }}>

                        <TextInput
                            style={styles.input}
                            onChangeText={setPassword}
                            value={password}
                            placeholder="Password"
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />

                    </View>
                    <View style={{ width: '90%', alignSelf: 'center' }}>

                        <TextInput
                            style={styles.input}
                            onChangeText={setConfirmpassword}
                            value={confirmpassword}
                            placeholder="Confirm Password"
                            placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                        />

                    </View>
                    <View style={{ width: '90%', alignSelf: 'center' }}>
                        <CheckBox
                            title="Terminal-2"
                            checked={checked1}
                            onPress={() => setChecked1(!checked1)}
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
                    {/* <TouchableOpacity onPress={() => props.navigation.navigate('AddEmployee')}> */}
                    <TouchableOpacity onPress={AddEmployes}>
                        <View style={styles.regbtnroot}>
                            <Text style={{ alignSelf: 'center', fontSize: 20, color: '#fff', }}>Register</Text>

                        </View>
                    </TouchableOpacity>

                    {/* </ScrollView> */}
                </View>
            </ScrollView>

        </View>
    )
}

export default AddEmployeeForm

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
    cardmasterroot: {
        width: '95%',
        backgroundColor: "#fff",
        height: 820,
        marginTop: 30,
        borderWidth: 1,
        borderColor: colors?.darkblue,
        alignSelf: 'center',
        borderRadius: 10,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
        marginBottom: 50
    },
    addemptext: {
        alignSelf: 'center',
        fontSize: 20,
        color: colors?.darkblue,
        fontWeight: 'bold',
        marginTop: 25
    },
    regbtnroot: {
        width: '80%',
        height: 50,
        backgroundColor: colors?.blue,
        alignSelf: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderRadius: 15,
        marginTop: 15,
        marginBottom: 10
    }

})

