

import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Platform, BackHandler, FlatList, TextInput, ActivityIndicator } from 'react-native'
import colors from '../../../components/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../../../ApiBaseSetUp'
import axios from 'axios';
import { useIsFocused } from '@react-navigation/native';
import Modal from "react-native-modal";
import { ScrollView } from 'react-native-gesture-handler';


const AttendancesReqforEmloye = (props) => {

    const [datalist, setDatalist] = useState([])
    const [showLoader, setShowLoader] = useState(false);
    const isFocused = useIsFocused();

    const [search, setSearch] = useState('');
    const [filteredDataSource, setFilteredDataSource] = useState([]);
    const [masterDataSource, setMasterDataSource] = useState([]);
    const [isModalVisiblebeneficial, setModalVisiblebeneficial] = useState(false);

    const [status, setStatus] = useState(0);
    const [imgurl, setImgurl] = useState("");

    const filteredItems = datalist.filter(item => item.AttedanceStatus === status);
    console.log("filteredItems from api", filteredItems)

    const ModalOpen = () => {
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
            fetchlist()
        });
        return focusHandler;
    }, [props]);

    const fetchlist = async () => {
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };
        axios
            .get(API_BASE_URL + 'user/attendance/request/list', config)
            .then(res => {
                setImgurl(res.data.image_base_url)

                if (res?.data?.success === true) {
                    setShowLoader(false)
                    // console.log("api res is :", res?.data?.data)
                    setDatalist(res?.data?.data)
                    setFilteredDataSource(res?.data?.data);
                    setMasterDataSource(res?.data?.data);
                }
            })

            .catch(error => {
                setShowLoader(false)
               // alert('We are facing some technical issues team is looking into it.')
            });
    }



    const flatAdd = ({ item }) => {
        //const navigation = useNavigation()
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            const date = new Date(dateString);
            const formattedDate = new Intl.DateTimeFormat('en-US', options).format(date);
            return formattedDate;
        }

        // Example usage
        const formattedDate = formatDate(item?.created_at.substring(0, 10)); // Replace '2023-05-21' with your desired date

        let ob = {
            AttedanceId: item?.AttedanceId,
            Status: item?.Status,
            user_name: item?.user_name,
            ClockOut_Time: item?.ClockOut_Time,
            ClockIn_Time: item?.ClockIn_Time,
            ShiftType: item?.ShiftType,
            image: item?.Selfie,
            address: item?.Address,
            des: item?.role,
            TerminalId: item?.TerminalId,
            terminal_name: item?.terminal_name,
            ImgUrl:imgurl,
            DateTime:item?.DateTime,
            Break:item?.Break,
            RejectReason:item?.RejectReason,
            

        }
        return (
            <>

                <View style={{ marginBottom: 5 }}>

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

                    <TouchableOpacity activeOpacity={1} onPress={() => {
                         console.log('Navigating with Alldata:', ob);
                    props.navigation.navigate('AttendanceReqEmployesDetails', {
                         Alldata: ob
                    })
                    }}>


                        <View style={styles.cardroot}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                                <View style={{ flexDirection: 'row', marginLeft: 20, }}>
                                    <View style={{ alignSelf: 'center', marginHorizontal: 20 }}>
                                        <Text style={{ fontSize: 14, color: colors?.blue, fontWeight: '500', marginTop: 10 }}> From: {item?.user_name} ({item.
                                            role
                                        })</Text>
                                        <Text style={{ fontSize: 14, color: colors?.blue, fontWeight: '500', }}> To: {item?.to_name
                                        } ({item.to_role

                                            })</Text>
                                        <Text style={{ fontSize: 12, color: colors?.blue }}> Shift Type: {item?.ShiftType
                                            == null ? <Text>N/A</Text> : item?.ShiftType
                                        }, Terminal : {item.terminal_name == null ? "N/A" : item.terminal_name}  </Text>

                                    </View>
                                </View>

                                {
                                    item?.AttedanceStatus == "0" ?
                                        <TouchableOpacity>
                                            <View style={{ width: 50, height: 18, backgroundColor: '#F39C12', borderBottomStartRadius: 2, justifyContent: 'center', alignSelf: 'center', borderTopRightRadius: 8, position: 'absolute', left:-50  }}>
                                                <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Pending</Text>
                                            </View>
                                        </TouchableOpacity>

                                        : item?.AttedanceStatus == "1"

                                            ?
                                            <TouchableOpacity>
                                                <View style={{ width: 50, height: 18, backgroundColor: 'green', borderBottomStartRadius: 2, justifyContent: 'center', alignSelf: 'center', borderTopRightRadius: 8 , position: 'absolute', left:-50 }}>
                                                    <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Approved</Text>
                                                </View>
                                            </TouchableOpacity>
                                            : item?.AttedanceStatus == "2"
                                                ?
                                                <TouchableOpacity>
                                                    <View style={{ width: 50, height: 18, backgroundColor: 'red', borderBottomStartRadius: 2, justifyContent: 'center', alignSelf: 'center', borderTopRightRadius: 8 , position: 'absolute', left:-50 }}>
                                                        <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Rejected</Text>
                                                    </View>
                                                </TouchableOpacity>
                                                : null
                                }
                            </View>

                            <View>
                                <Text style={{ color: colors?.orange, fontSize: 10, fontWeight: 'bold', alignSelf: 'flex-end', marginRight: 2 }}>{formattedDate}</Text>
                            </View>

                        </View>
                    </TouchableOpacity>

                </View>
            </>

        )

    }


    const searchFilterFunction = (text) => {
        // Check if searched text is not blank
        if (text) {
            // Inserted text is not blank
            // Filter the masterDataSource and update FilteredDataSource
            const newData = masterDataSource.filter(function (item) {
                // Applying filter for the inserted text in search bar
                const itemData = item.user_name
                    ? item.user_name.toUpperCase()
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
        <View style={{ flex: 1, }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>My Attendances Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}> My Attendances Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>
            }

            {/* >>>>>>>>>>>>>>>>>>>>>> */}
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



            <View>

                <View style={{ marginBottom: 200, marginTop: 5 }}>
                    <View style={{ width: '100%', borderWidth: 0.2, borderColor: "#D5D8DC", height: 1, backgroundColor: "#D5D8DC" }}>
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

                    <FlatList
                        // data={filteredDataSource}
                        data={filteredItems}
                        nestedScrollEnabled
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={item => flatAdd(item)}
                        numColumns={1}
                        style={{ marginTop: 6, marginBottom: -45 }}
                        ListEmptyComponent={() => <Text style={{ alignSelf: "center" }}>No Data found</Text>}
                    />

                </View>
            </View>

            {/* >>>>>>>>>>>>>>>>>>>>>> */}




        </View>
    )
}

export default AttendancesReqforEmloye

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
    images: {
        resizeMode: 'contain',
        width: 60,
        height: 60,
        borderRadius: 60,
        borderWidth: 1,
        borderColor: colors?.blue,
    },
    cardroot: {
        width: '95%',
        backgroundColor: '#fff',
        alignSelf: 'center',
        marginTop: 4,
        borderRadius: 8,
        elevation: 4,
        shadowOffset: { width: 1, height: 1 },
        shadowColor: '#566573',
        shadowOpacity: 1.0,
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
    },
    searchroot: {
        flexDirection: "row",
        borderWidth: 1,
        width: '95%',
        alignSelf: 'center',
        marginTop: 20,
        height: 50,
        borderRadius: 10,
        backgroundColor: '#fff',
        borderColor: colors?.blue,
        elevation: 6
    }

})
