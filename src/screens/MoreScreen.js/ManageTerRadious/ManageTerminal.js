

import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Platform, BackHandler, TextInput, ScrollView, Switch, ActivityIndicator,useColorScheme } from 'react-native'
import colors from '../../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_BASE_URL } from '../../../ApiBaseSetUp';
import { isEmpty } from 'lodash'
import Dropdown from '../../../components/CustomDropDown/DropDown';
import { useIsFocused } from '@react-navigation/native';


const ManageTerminal = (props) => {
    const isDarkMode = useColorScheme() === 'dark';
    function handleBackButtonClick() {
        props.navigation.goBack();
        return true;
    }
    const isFocused = useIsFocused();
    const [isFocus, setIsFocus] = useState(false);
    const [open, setOpen] = useState(false);
    const [value1, setValue1] = useState(null);
    const [terminal, setTerminal] = useState(rad);
    const [textInputData, setTextInputData] = useState('');
    const [showLoader, setShowLoader] = useState(false);
    const [rad, setRad] = useState('');



    const [toggleState, setToggleState] = useState('1');
    const handleToggle = () => {
        setToggleState(!toggleState);
    };


    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', handleBackButtonClick);
        return () => {
            BackHandler.removeEventListener(
                'hardwareBackPress',
                handleBackButtonClick,
            );
        };
    }, []);



    const hitapi = async () => {
        if (value1 == null) {
            alert('Please select terminal')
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
            terminal_id: value1,
            terminal_radius: rad,
            status: toggleState == true ? 1 : 0
        }


        axios
            .post(API_BASE_URL + 'user/terminals/update', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    alert(res?.data?.message)
                    props.navigation.navigate('More')
                }
            })

            .catch(error => {
                setShowLoader(false)
              //  alert('We are facing some technical issues team is looking into it.')
            });
    }


    const getFundName = async (id) => {
        setRad(id?.radious)
        setValue1(id?.id)
        var fundName = await terminal.find(e => e.id == id);
        return;

    }



    const terminallist = async () => {
        setShowLoader(true)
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
                    //  alert(res?.data?.message)
                    setTerminal(res?.data?.data)
                    setShowLoader(false)
                    res.data.data.map((item) => {
                    })
                }
            })

            .catch(error => {
                setShowLoader(false)
              //  alert('We are facing some technical issues team is looking into it.')
            });
    }

    useEffect(() => {
        if (isFocused) {
            terminallist();

        }
    }, [isFocused]);


    const options = terminal?.map(item => ({
        title: item?.terminal_name,
        id: item?.id,
        radious: item?.terminal_radius,
    }));



    // useEffect(() => {
    //     switch(value1) {
    //       case 'option1':
    //         setTextInputData('Data for option 1');
    //         break;
    //       case 'option2':
    //         setTextInputData('Data for option 2');
    //         break;
    //       case 'option3':
    //         setTextInputData('Data for option 3');
    //         break;
    //       default:
    //         setTextInputData('');
    //     }
    //   }, [value1]);

    return (
        <View style={{ flex: 1 }}>
            <ScrollView>
                {
                    Platform.OS == 'android' ?
                        <View style={styles.header}>
                            <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Terminal Radius</Text>
                            <TouchableOpacity onPress={() => props.navigation.goBack()}>
                                <Image
                                    style={styles.arrowbac}
                                    source={require('../../../assets/back.png')}
                                />
                            </TouchableOpacity>
                        </View> :
                        <View style={styles.headerforios}>
                            <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Terminal Radius</Text>
                            <TouchableOpacity onPress={() => props.navigation.goBack()}>
                                <Image
                                    style={styles.arrowbacforios}
                                    source={require('../../../assets/back.png')}
                                />
                            </TouchableOpacity>
                        </View>

                }

                {/* body part  */}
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
                            marginTop: -150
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


                <View>

                </View>
                <View style={{
                    width: "70%", marginRight: 15, alignSelf: 'center', marginTop: 92,

                }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginBottom: 5, }}>Select Terminal</Text>
                    <Dropdown
                        options={options}
                        onSelect={text => getFundName(text)}
                        // onSelect={text => setValue1(text.id), getFundName}
                        headerTilte={'Select Terminal'}
                        /// placeholderText={isEmpty(value1) ? 'Select Terminal' : value1}
                        placeHolderTextStyle={
                            isEmpty(value1) ? { color: '#D3D3D3' } : { color: 'black' }
                        }
                    />

                </View>

                <View>

                </View>
                <View style={{
                    width: "75%", marginRight: 15, alignSelf: 'center', zIndex: 999
                }}>
                    <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginTop: 20, marginLeft: 15 }}>Radius in meter</Text>

                    <TextInput
                        style={styles.textinput}
                        onChangeText={setTextInputData}
                        value={rad}
                        autoCapitalize="none"
                        placeholder="Radius in meter"
                        editable={false}
                        placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                    />

                </View>
                <Text style={{ fontSize: 16, fontWeight: 'bold', color: colors?.blue, marginTop: 20, marginLeft: 55 }}>Manage Status</Text>

                <View style={{ alignSelf: 'flex-start', marginLeft: 55, marginTop: 10 }}>
                    <Switch value={toggleState} onValueChange={handleToggle} />
                </View>

            </ScrollView>

            <TouchableOpacity onPress={() => hitapi()}>
                <View style={{ width: '90%', height: 50, backgroundColor: colors?.blue, alignSelf: 'center', marginBottom: 20, borderRadius: 10, justifyContent: 'center' }}>
                    <Text style={{ color: "#fff", fontSize: 16, alignSelf: 'center', fontWeight: 'bold' }}>SUBMIT CHANGES</Text>

                </View>
            </TouchableOpacity>
        </View>
    )
}

export default ManageTerminal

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
    height: {
        borderWidth: 1,
        width: '90%',
        alignSelf: 'center',
        borderRadius: 10,
        height: 50,
        marginTop: 10,
        borderColor: colors?.brown,
        fontSize: 18,
        letterSpacing: 2
    },
    textinput: {
        height: 45,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        borderRadius: 8,
        fontSize: 18,
        marginTop: 5,
        color: "#000"

    },

})



