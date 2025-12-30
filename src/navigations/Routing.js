import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, TouchableOpacity, Image } from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons';
import TabNavigator from './TabNavigator';
import Splash from '../screens/Splash/Splash';
import Onboarding1 from '../screens/OnBoarding/Onboarding1';
import Onboarding2 from '../screens/OnBoarding/Onboarding2';
import Onboarding3 from '../screens/OnBoarding/Onboarding3';
import Login from '../screens/LoginSignUp/Login';
import Profile from '../screens/Profile/Profile';
import AccountSetting from '../screens/Profile/AccountSetting';
import AddEmployee from '../screens/MoreScreen.js/AddEmployeeAdmin/AddEmployee';
import Shift from '../screens/MoreScreen.js/ShiftRequest/Shift';
import Leave from '../screens/MoreScreen.js/LeaveRequest/Leave';
import MyLeave from '../screens/MoreScreen.js/MyLeave/MyLeave';
import Support from '../screens/MoreScreen.js/Support/Support';
import Contact from '../screens/MoreScreen.js/Contact/Contact';
import AddEmployeeForm from '../screens/MoreScreen.js/AddEmployeeAdmin/AddEmployeeForm';
import Employessdetails from '../screens/MoreScreen.js/AddEmployeeAdmin/Employessdetails';
import Arequest from '../screens/MoreScreen.js/AttendancesReqAdmin/Arequest';
import AttendancesReqforEmloye from '../screens/MoreScreen.js/MyAttendancesRequest/AttendancesReqforEmloye';
import AttendanceReqEmployesDetails from '../screens/MoreScreen.js/MyAttendancesRequest/AttendanceReqEmployesDetails';
import ManageTerminal from '../screens/MoreScreen.js/ManageTerRadious/ManageTerminal';
import ArequestDetails from '../screens/MoreScreen.js/AttendancesReqAdmin/ArequestDetails';
import ChangePassword from '../screens/Profile/ChangePassword';
import UpdateProfile from '../screens/Profile/UpdateProfile';
import Notifications from '../screens/Notifications/Notifications';
import LeaveRequestDetails from '../screens/MoreScreen.js/LeaveRequest/LeaveRequestDetails';
import UpdateLeaveStaff from '../screens/TabScreens/UpdateLeaveStaff';
import AttendancesEmployee from '../screens/MoreScreen.js/Attendances Request Emloyess/AttendancesEmloyee';
import AttendancesEmloyeeDetails from '../screens/MoreScreen.js/Attendances Request Emloyess/AttendancesEmloyeeDetails';
import RegisterAccount from '../screens/LoginSignUp/RegisterAccount';
import Home from '../screens/TabScreens/Home';



const AppStack = createNativeStackNavigator();

const Routing = () => {
  return (
    <AppStack.Navigator>

      <AppStack.Screen
        name="Splash"
        component={Splash}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />

      <AppStack.Screen
        name="TabNavigator"
        component={TabNavigator}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />

      <AppStack.Screen
        name="Onboarding1"
        component={Onboarding1}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />

      <AppStack.Screen
        name="Onboarding2"
        component={Onboarding2}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />

      <AppStack.Screen
        name="Onboarding3"
        component={Onboarding3}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />

      <AppStack.Screen
        name="Login"
        component={Login}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Profile"
        component={Profile}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Account"
        component={AccountSetting}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />

      <AppStack.Screen
        name="AddEmployee"
        component={AddEmployee}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Shift"
        component={Shift}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Leave"
        component={Leave}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="MyLeave"
        component={MyLeave}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Support"
        component={Support}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Contact"
        component={Contact}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="AddEmployeeForm"
        component={AddEmployeeForm}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"youtube
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Employessdetails"
        component={Employessdetails}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Arequest"
        component={Arequest}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="AttendancesReqforEmloye"
        component={AttendancesReqforEmloye}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="AttendanceReqEmployesDetails"
        component={AttendanceReqEmployesDetails}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="ManageTerminal"
        component={ManageTerminal}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="ArequestDetails"
        component={ArequestDetails}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="ChangePassword"
        component={ChangePassword}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="UpdateProfile"
        component={UpdateProfile}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Notifications"
        component={Notifications}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="LeaveRequestDetails"
        component={LeaveRequestDetails}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="UpdateLeaveStaff"
        component={UpdateLeaveStaff}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="AttendancesEmployee"
        component={AttendancesEmployee}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="AttendancesEmloyeeDetails"
        component={AttendancesEmloyeeDetails}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="RegisterAccount"
        component={RegisterAccount}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
      <AppStack.Screen
        name="Home"
        component={Home}
        options={({ navigation }) => ({
          headerTitleStyle: {
            color: '#000',
          },
          headerShown: false,
          headerStyle: {
            backgroundColor: '#fff',
          },
          headerLeft: () => (
            <View style={{ marginLeft: 10 }}>
              <Icon.Button
                name="arrow-back-sharp"
                size={30}
                backgroundColor="#fff"
                color="#000"
                onPress={() => navigation.goBack()}
              />
            </View>
          ),
        })}
      />
    </AppStack.Navigator>
  )
}
export default Routing;