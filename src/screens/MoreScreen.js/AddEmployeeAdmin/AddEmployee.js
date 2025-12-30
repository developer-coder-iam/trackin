import React, { useState, useEffect } from 'react'
import { StyleSheet, Text, View, Image, TextInput, Platform, FlatList, ActivityIndicator, BackHandler, RefreshControl, useColorScheme, ScrollView } from 'react-native'
// import { ScrollView } from 'react-native-gesture-handler'
import colors from '../../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../../ApiBaseSetUp'
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';
import Modal from "react-native-modal";
import { GestureHandlerRootView,TouchableOpacity } from 'react-native-gesture-handler';



const data = [
    {
        id: 1,
        name: 'Rahul yadav'
    },
    {
        id: 2,
        name: 'Rahul yadav'
    },
    {
        id: 3,
        name: 'Rahul yadav'
    },
    {
        id: 4,
        name: 'Rahul yav'
    }
]



const AddEmployee = (props) => {
const isDarkMode = useColorScheme() === 'dark';

    const [datalist, setDatalist] = useState([])
    const [showLoader, setShowLoader] = useState(false);
    const isFocused = useIsFocused();
    const [refreshing, setRefreshing] = useState(false);
    const [userid, setUserid] = useState("");
    const [isModalVisible, setModalVisible] = useState(false);
    const [isModalVisible1, setModalVisible1] = useState(false);

    const deactivate = () => {
        setModalVisible(!isModalVisible)
    }
    const activate = () => {
        setModalVisible1(!isModalVisible1)
    }



    // search bar added

    const [search, setSearch] = useState('');
    const [filteredDataSource, setFilteredDataSource] = useState([]);
    const [masterDataSource, setMasterDataSource] = useState([]);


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

    const onRefresh = () => {
        setRefreshing(true);

        setTimeout(() => {
            setRefreshing(false);
            fetchlist()
            setDatalist(masterDataSource);
        }, 2000);
    };

    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            fetchlist()
        });
        return focusHandler;
    }, [props]);

    // useEffect(() => {
    //     if (isFocused) {
    //         fetchlist();

    //     }
    // }, [isFocused]);

    const fetchlist = async () => {

        setShowLoader(true)

        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };


        axios
            .get(API_BASE_URL + 'user/get/staff/list', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    // setDatalist(res?.data)
                    setFilteredDataSource(res?.data?.data);
                    setMasterDataSource(res?.data?.data);

                }
            })

            .catch(error => {
               // alert('We are facing some technical issues team is looking into it.')
            });
    }
    //  deactivate api call >>>>

    const deactivateHit = async () => {
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            user_id: userid,
        }
        axios
            .post(API_BASE_URL + 'user/deactive/account', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    deactivate()
                    fetchlist()
                    alert(res?.data?.message)
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }

    //  deactivate api call >>>>
    //  deactivate api call >>>>

    const ActivateHit = async () => {
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };

        const body = {
            user_id: userid,
        }
        axios
            .post(API_BASE_URL + 'user/activate/account', body, config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    activate()
                    fetchlist()
                    alert(res?.data?.message)
                }
            })

            .catch(error => {
                setShowLoader(false)
                //alert('We are facing some technical issues team is looking into it.')
            });
    }

    //  deactivate api call >>>>



    const employesss = ({ item }) => {
        return (
            <TouchableOpacity onPress={() => props.navigation.navigate('Employessdetails', {
                emid: item?.UserId
            })}>
                <View style={{ backgroundColor: item.account_status == 0 ? '#F1948A' : '#fff', elevation: 4, padding: 5, opacity: item.account_status == 0 ? 0.6 : null }}>


                    {
                        item.account_status == 1 ?
                            <TouchableOpacity activeOpacity={0.2} onPress={() => deactivate() & setUserid(item.id)}>
                                <Image
                                    style={styles.backend1}
                                    source={require('../../../assets/disable.png')}
                                />
                            </TouchableOpacity>
                            :

                            <TouchableOpacity activeOpacity={0.2} onPress={() => activate() & setUserid(item.id)}>
                                <Image
                                    style={styles.backend1}
                                    source={require('../../../assets/off-button.png')}
                                />
                            </TouchableOpacity>

                    }




                    <View style={{ flexDirection: "row", marginTop: -8 }}>
                        <Image
                            style={styles.usericon}
                            source={{ uri: item?.ProfileImage == null ? 'https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg' : 'https://attendance.pyrexapps.com/storage/app/public/selfies/' + item?.ProfileImage }}
                        />
                        <View>
                            <Text style={{ fontSize: 16, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 20, }}>{item?.name}</Text>
                            <View style={{ flexDirection: 'row' }}>
                                <Text style={{ fontSize: 12, fontWeight: '500', color: "#000", marginLeft: 10, marginTop: 5, }}>{item?.designation}</Text>
                                {/* <Text style={{ fontSize: 12, fontWeight: '500', color: "#000", marginLeft: 5, marginTop: 5, }}>({item?.role_name})</Text> */}
                            </View>
                        </View>
                    </View>
                </View>

                {/* Line>>>>>>>>>> */}
                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 5 }}>

                </View>
                {/* Line>>>>>>>>>> end */}
            </TouchableOpacity>

        )
    }

    const searchFilterFunction = (text) => {
        // Check if searched text is not blank
        if (text) {
            // Inserted text is not blank
            // Filter the masterDataSource and update FilteredDataSource
            const newData = masterDataSource.filter(function (item) {
                // Applying filter for the inserted text in search bar
                const itemData = item.name
                    ? item.name.toUpperCase()
                    : ''.toUpperCase();
                const textData = text.toUpperCase();
                return itemData.indexOf(textData) > -1;
            });
            setFilteredDataSource(newData);
            setSearch(text);
        } else {
            // Inserted text is blank
            // Update FilteredDataSource with masterDataSource
            setFilteredDataSource(masterDataSource);
            setSearch(text);
        }
    };

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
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



            <View>
                <Modal isVisible={isModalVisible}
                    animationType="slide"
                >
                <GestureHandlerRootView>
                    <View style={{ width: '80%', height: 160, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6, borderWidth: 1, borderColor: 'green', justifyContent: 'center' }}>
                        <Text style={{ alignSelf: 'center', fontSize: 16, fontWeight: '500', letterSpacing: 1, }}>Are you sure deactivate ?</Text>

                        <View style={{ flexDirection: "row", justifyContent: 'space-evenly', marginTop: 35 }}>
                            <TouchableOpacity onPress={deactivate}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.red, alignSelf: 'center', borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Cancel</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={deactivateHit}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, alignSelf: 'center', borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Yes</Text>
                                </View>
                            </TouchableOpacity>

                        </View>


                    </View>
                    </GestureHandlerRootView>
                </Modal>
            </View>
            <View>
                <Modal isVisible={isModalVisible1}
                    animationType="slide"
                >
                <GestureHandlerRootView>
                    <View style={{ width: '80%', height: 160, backgroundColor: '#fff', alignSelf: 'center', borderRadius: 10, elevation: 6, borderWidth: 1, borderColor: 'green', justifyContent: 'center' }}>
                        <Text style={{ alignSelf: 'center', fontSize: 16, fontWeight: '500', letterSpacing: 1, }}>Are you sure activate ?</Text>

                        <View style={{ flexDirection: "row", justifyContent: 'space-evenly', marginTop: 35 }}>
                            <TouchableOpacity onPress={activate}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.red, alignSelf: 'center', borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Cancel</Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={ActivateHit}>
                                <View style={{ width: 100, height: 40, backgroundColor: colors?.blue, alignSelf: 'center', borderRadius: 10, justifyContent: 'center', marginTop: 15 }}>
                                    <Text style={{ color: "#fff", fontSize: 14, alignSelf: 'center', fontWeight: 'bold' }}>Yes</Text>
                                </View>
                            </TouchableOpacity>

                        </View>


                    </View>
                    </GestureHandlerRootView>
                </Modal>
            </View>

            {/* <ScrollView> */}
            <TouchableOpacity activeOpacity={1} onPress={() => props.navigation.navigate('AddEmployeeForm')}>
                <View style={{ width: '95%', height: 50, backgroundColor: '#fff', elevation: 6, marginTop: 20, justifyContent: 'center', borderWidth: 1, borderColor: colors?.blue, alignSelf: 'center', borderRadius: 10 }}>
                    <Text style={{ alignSelf: "center", fontSize: 20, color: colors?.darkblue, fontWeight: 'bold', }}>Add Employee</Text>
                </View>
            </TouchableOpacity>


            <View style={{ flexDirection: "row", borderWidth: 1, width: '95%', alignSelf: 'center', marginTop: 20, height: 50, borderRadius: 10, backgroundColor: '#fff', borderColor: colors?.blue, elevation: 6 }}>
                <Image
                    style={styles.search}
                    source={require('../../../assets/Search.png')}
                />

                <TextInput
                    style={styles.input}
                    onChangeText={(text) => searchFilterFunction(text)}
                    value={search}
                    placeholder="Search"
                    placeholderTextColor={isDarkMode ? "#A0A0A0" : "#808080"} 
                />
            </View>


            <View style={{ width: '100%', height: 600, backgroundColor: "#fff", elevation: 1, marginTop: 25, flex: 1, elevation: 6 }}>

                {/* Line>>>>>>>>>> */}
                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', }}>

                </View>
                {/* Line>>>>>>>>>> end */}
                <View>
                    <Text style={{ fontWeight: 'bold', color: "#000", margin: 10, marginTop: 22 }}>Employees List</Text>
                </View>
                {/* Line>>>>>>>>>> */}
                <View style={{ width: '100%', borderWidth: 0.5, borderColor: '#ABB2B9', marginTop: 5 }}>

                </View>
                {/* Line>>>>>>>>>> end */}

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
                <FlatList
                    data={filteredDataSource}
                    nestedScrollEnabled
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={item => employesss(item)}
                    numColumns={1}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }

                />

            </View>

            {/* </ScrollView> */}

        </View>
        </GestureHandlerRootView>
    )
}

export default AddEmployee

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
    // >>>>>>>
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
        marginTop: 20,
        position: 'absolute',
        alignSelf: 'flex-end',
        right: 10


    },
    usericon: {
        width: 50,
        height: 50,
        resizeMode: 'contain',
        marginTop: 15,
        marginLeft: 15,
        borderRadius: 20,

    },
    usericon1: {
        width: 28,
        height: 28,
        resizeMode: 'contain',
        marginTop: 25,
        marginLeft: 15,
    },
    input: {
        height: 50,
        margin: 12,
        // borderWidth: 1,
        // padding: 10,
        width: '70%',
        fontWeight: '400',
        fontSize: 20, marginTop: -1
    },
    search: {
        width: 25, height: 25,
        resizeMode: 'contain',
        marginTop: 10, margin: 10
    }

})
