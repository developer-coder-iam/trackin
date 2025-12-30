import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Platform, BackHandler, FlatList, ActivityIndicator, TextInput } from 'react-native'
import { API_BASE_URL } from '../../../ApiBaseSetUp'
import colors from '../../../components/Colors'
import AsyncStorage from '@react-native-async-storage/async-storage'
import axios from 'axios'


const Leave = (props) => {
    const [datalist, setDatalist] = useState([])
    const [showLoader, setShowLoader] = useState(false);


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



    const fetchlist = async () => {
        setShowLoader(true)
        const token = await AsyncStorage.getItem('JWT');
        let config = {
            headers: {
                Authorization: 'Bearer ' + token,
            },
        };
        axios
            .get(API_BASE_URL + 'user/get/leave/requests', config)
            .then(res => {
                if (res?.data?.success === true) {
                    setShowLoader(false)
                    setDatalist(res?.data?.data)

                }
            })

            .catch(error => {
                setShowLoader(false)
              //  alert('We are facing some technical issues team is looking into it.')
            });
    }

    React.useEffect(() => {
        const focusHandler = props.navigation.addListener('focus', () => {
            fetchlist()
        });
        return focusHandler;
    }, [props]);


    const Item = ({ item, }) => {
        //const navigation = useNavigation()
        // Format a date as "2023 May 21"
        function formatDate(dateString) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            const date = new Date(dateString);
            const formattedDate = new Intl.DateTimeFormat('en-US', options).format(date);
            return formattedDate;
        }

        // Example usage
        const formattedDate = formatDate(item?.created_at.substring(0, 10)); // Replace '2023-05-21' with your desired date

        let ob = {
            LeaveTypeName: item?.LeaveTypeName,
            Applieddate: formattedDate,
            LeaveFromDate: item?.LeaveFromDate,
            LeaveToDate: item?.LeaveToDate,
            Note: item?.Note,
            LeaveTypeId: item?.id,
            status : item?.ApproveStatus 

        }
        return (

            <>
                {/* <TouchableOpacity activeOpacity={1} onPress={() => props.navigation.navigate('LeaveRequestDetails', {
                        Alldata: ob
                    })}>
                        <View style={{
                            width: '95%', backgroundColor: '#fff', alignSelf: 'center', marginTop: 2, borderRadius: 5, elevation: 4, shadowOffset: { width: 1, height: 1 },
                            shadowColor: '#566573',
                            shadowOpacity: 1.0,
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


                            <View style={{ justifyContent: 'space-around', marginTop: -4 }}>
                                <Text style={{ color: '#000', letterSpacing: 2 }}>From : (Rahul)</Text>
                                <Text style={{ color: '#000', letterSpacing: 2 }}>From : (Rahul)</Text>
                                <Text style={{ color: '#000', letterSpacing: 2 }}>Date:</Text>
                            </View>

                            
                            <View style={{ flexDirection: 'row', justifyContent: 'space-around', }}>
                                <Text style={{ color: 'green', letterSpacing: 1, fontSize: 12, fontWeight: 'bold' }}>{item?.LeaveTypeName == null ? <Text>No data found</Text> : item?.LeaveTypeName}</Text>
                                <Text style={{ color: colors?.orange, fontSize: 12, fontWeight: 'bold', }}>{formattedDate}</Text>
                            </View>

                        </View>
                    </TouchableOpacity> */}
                <View style={{ marginBottom: 5 }}>


                    <TouchableOpacity activeOpacity={1} onPress={() => props.navigation.navigate('LeaveRequestDetails', {
                        Alldata: ob

                    })}>

                        <View style={styles.cardroot}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>

                                <View style={{ flexDirection: 'row', marginLeft: 20, }}>
                                    {/* <Image
                    style={styles.images}
                    source={{ uri: "https://www.dgvaishnavcollege.edu.in/dgvaishnav-c/uploads/2021/01/dummy-profile-pic.jpg" }}
                /> */}
                                    <View style={{ alignSelf: 'center', marginHorizontal: 20 }}>
                                        <Text style={{ fontSize: 14, color: colors?.blue, fontWeight: '500', marginTop: 10 }}> From: {item?.user_name} ({item.
                                            user_role
                                        })</Text>
                                        <Text style={{ fontSize: 14, color: colors?.blue, fontWeight: '500', }}> To: {item?.SupervisorName
                                        } ({item.supervisor_role

                                            })</Text>
                                        <Text style={{ fontSize: 12, color: colors?.blue }}> Leave Type: {item?.LeaveTypeName
                                            == null ? <Text>N/A</Text> : item?.LeaveTypeName
                                        }  </Text>

                                    </View>
                                </View>

                                {
                                    item?.ApproveStatus == "0" ?
                                        <TouchableOpacity>
                                            <View style={{ width: 50, height: 18, backgroundColor: '#F39C12', borderBottomStartRadius: 2, justifyContent: 'center', alignSelf: 'center', borderTopRightRadius: 8,position: 'absolute', left:-50  }}>
                                                <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Pending</Text>
                                            </View>
                                        </TouchableOpacity>

                                        : item?.ApproveStatus == "1"

                                            ?
                                            <TouchableOpacity>
                                                <View style={{ width: 50, height: 18, backgroundColor: 'green', borderBottomStartRadius: 2, justifyContent: 'center', alignSelf: 'center', borderTopRightRadius: 8 , position: 'absolute', left:-50 }}>
                                                    <Text style={{ color: '#fff', fontSize: 8, alignSelf: 'center', fontWeight: '500', letterSpacing: 1 }}>Approved</Text>
                                                </View>
                                            </TouchableOpacity>
                                            : item?.ApproveStatus == "2"
                                                ?
                                                <TouchableOpacity>
                                                    <View style={{ width: 50, height: 18, backgroundColor: 'red', borderBottomStartRadius: 2, justifyContent: 'center', alignSelf: 'center', borderTopRightRadius: 8, position: 'absolute', left:-50  }}>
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
        );
    }

    return (
        <View style={{ flex: 1, }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Leave Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Leave Request</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }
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

            <View style={{ marginTop: 8, marginBottom: 65 }}>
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
                    data={filteredItems}
                    nestedScrollEnabled
                    renderItem={item => Item(item)}
                    numColumns={1}
                    style={{ marginTop: 8, marginBottom: 45 }}
                    ListEmptyComponent={() => <Text style={{ alignSelf: "center" }}>No Data found</Text>}

                />

            </View>
            {/* body end>>>>>> */}
        </View>
    )
}

export default Leave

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
    cardroot: {
        width: '95%',
        // height: 70,
        backgroundColor: '#fff',
        alignSelf: 'center',
        marginTop: 4,
        borderRadius: 8,
        elevation: 4,
    },

})
