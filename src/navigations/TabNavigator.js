import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Text, Image } from 'react-native'
import Home from "../screens/TabScreens/Home";
import TimeSheet from "../screens/TabScreens/TimeSheet";
import Attendances from "../screens/TabScreens/Attendances";
import Approval from "../screens/TabScreens/Approval";
import More from "../screens/TabScreens/More";
import colors from "../components/Colors";



const Tab = createBottomTabNavigator();

const TabNavigator = () => {

    return (
        <Tab.Navigator
            screenOptions={{
                keyboardHidesTabBar: 'true',
                tabBarShowLabel: false,
                tabBarStyle: {
                    position: "absolute",
                    buttom: 20,
                    elevation: 1,
                     height: 70,
                   // height: 55,
                    elevation: 10,
                    shadowOffset: { width: 1, height: 1 },
                    shadowColor: '#566573',
                    shadowOpacity: 1.0
                    
                },
                tabBarIconStyle: {
                    height: 15,
                }
            }}
        >

            <Tab.Screen name="Home" component={Home} options={{
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    focused ?
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/Home2.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>Home</Text>
                        </View>
                        :
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/Home1.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>Home</Text>
                        </View>

                ),
            }} />


            <Tab.Screen name="TimeSheet" component={TimeSheet} options={{
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    focused ?
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/timesheet2.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>TimeSheet</Text>
                        </View>
                        :
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/Timesheet1.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>TimeSheet</Text>
                        </View>

                ),
            }} />




            <Tab.Screen name="Attendances" component={Attendances} options={{
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    focused ?
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/attendence2.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>Attendence</Text>
                        </View>
                        :
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/attendence1.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>Attendence</Text>
                        </View>

                ),
            }} />


            <Tab.Screen name="Approval" component={Approval} options={{
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    focused ?
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/Approve2.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>Leave</Text>
                        </View>
                        :
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/Approve1.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>Leave</Text>
                        </View>

                ),
            }} />

            <Tab.Screen name="More" component={More} options={{
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                    focused ?
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/More2.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>More</Text>
                        </View>
                        :
                        <View style={{ alignItems: "center", justifyContent: "center", top: 5 }}>
                            <Image source={require('../assets/More1.png')} resizeMode="contain" style={{
                                width: 20,
                                height: 20,
                                // tintColor: focused ? '#2C3E50' : '#748c94'
                            }} />
                            <Text style={{ color: focused ? colors?.blue : '#748c94', fontSize: 12 }}>More</Text>
                        </View>
                ),
            }} />

        </Tab.Navigator>
    );
};

export default TabNavigator;

