import React, { useEffect } from 'react'
import { StyleSheet, Text, View, TouchableOpacity, Image, Platform, BackHandler, Linking } from 'react-native'
import colors from '../../../components/Colors'


const Contact = (props) => {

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


    return (
        <View style={{ flex: 1 }}>
            {
                Platform.OS == 'android' ?
                    <View style={styles.header}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', }}>Contact</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbac}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View> :
                    <View style={styles.headerforios}>
                        <Text style={{ color: "#fff", fontSize: 22, alignSelf: 'center', marginTop: 25 }}>Contact</Text>
                        <TouchableOpacity onPress={() => props.navigation.goBack()}>
                            <Image
                                style={styles.arrowbacforios}
                                source={require('../../../assets/back.png')}
                            />
                        </TouchableOpacity>
                    </View>

            }

            <View>
                <Text style={{ alignSelf: 'center', fontSize: 18, marginTop: 20, color: colors?.blue, fontWeight: '500' }}>PYREX UK LTD</Text>
            </View>
            <View>
                <Text style={{ alignSelf: 'center', width: '90%', fontSize: 18, marginTop: 20, color: "green" }}><Text style={{ fontSize: 18, alignSelf: 'center', fontWeight: 'bold', color: colors?.blue }}>Main Office:</Text> Heathrow Four
                    Heathrow Boulevard, 280 Bath Road
                    West Drayton
                    UB7 0DQ</Text>
            </View>




            <TouchableOpacity onPress={() => {
                Linking.openURL('mailto: admin@pyrexsecurity.com');
            }}
            >
                <View>
                    <Text style={{ alignSelf: 'center', width: '90%', fontSize: 18, marginTop: 20, color: "green" }}><Text style={{ fontSize: 18, alignSelf: 'center', fontWeight: 'bold', color: colors?.blue }} >Email:</Text> admin@pyrexsecurity.com
                    </Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => {
                Linking.openURL('tel:+44 (0) 20 3129 6930');
            }}
            >
                <View>
                    <Text style={{ alignSelf: 'center', width: '90%', fontSize: 18, marginTop: 20, color: "green" }}><Text style={{ fontSize: 18, alignSelf: 'center', fontWeight: 'bold', color: colors?.blue }}>Tel:</Text> +44 (0) 20 3129 6930
                    </Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default Contact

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

})




