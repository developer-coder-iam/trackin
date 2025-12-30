// import React from 'react'
// import { StyleSheet, Text, View, Image, ImageBackground, TouchableOpacity } from 'react-native';
// import colors from '../../components/Colors';

// const Onboarding1 = (props) => {

//     return (
//         <>
//             <View style={{ flex: 1 }}>


//                 <ImageBackground
//                     style={styles.image}
//                     source={require('../../assets/Onboarding1.png')}>

//                     <Image
//                         style={styles.logo}
//                         source={require('../../assets/BrandLogo.png')}
//                     />
//                     <Image
//                         style={styles.onboardimg}
//                         source={require('../../assets/Plan/aeroplane_image4.png')}
//                     />
//                     <View>
//                         <Text style={styles.text1}>Get Started With Modern Way </Text>
//                         <Text style={styles.text2}>of Punching Your Attendence </Text>

//                     </View>

//                     {/* dot section start */}
//                     <View style={styles.dots}>


//                         <View style={styles.rootdot}>

//                         </View>

//                         <View style={styles.dot}>

//                         </View>

//                         <View style={styles.dot}>

//                         </View>

//                     </View>
//                     {/* dot section end >>>>>>>>>>>>>>>>>>>>>>>>>>>> */}

//                     <TouchableOpacity onPress={() => props.navigation.navigate('Onboarding2')}>
//                         <View>
//                             <Text style={
//                                 styles.next

//                             }>Next</Text>
//                         </View>
//                     </TouchableOpacity>

//                 </ImageBackground>
//             </View>





//         </>
//     )
// }

// export default Onboarding1

// const styles = StyleSheet.create({
//     image: {
//         width: '100%',
//         height: '100%',
//         resizeMode: "contain",
//         position: "absolute"
//     },
//     logo: {
//         width: 70,
//         height: 70,
//         resizeMode: "contain",
//         alignSelf: "center",
//         marginTop: 50
//     },
//     onboardimg: {
//         width: '90%',
//         height: '50%',
//         resizeMode: "contain",
//         alignSelf: "center"

//     },
//     text1: {
//         color: colors?.brown,
//         fontSize: 22,
//         alignSelf: "center",
//         marginTop: 40,
//         fontWeight: "bold",
//         // fontFamily: 'notoserif'
//     },

//     text2: {
//         color: colors?.brown,
//         fontSize: 22,
//         alignSelf: "center",
//         marginTop: 1,
//         // fontFamily: 'notoserif',
//         fontWeight: "bold",



//     },
//     rootdot:
//     {
//         width: 20,
//         height: 10,
//         backgroundColor: colors?.blue,
//         marginHorizontal: 10,
//         borderRadius: 5
//     },
//     dot: {
//         width: 10,
//         height: 10,
//         backgroundColor: colors?.dotcolor,
//         marginHorizontal: 10,
//         borderRadius: 5
//     },
//     next: {
//         marginTop: 50,
//         alignSelf: "flex-end",
//         marginRight: 25,
//         fontSize: 16,
//         color: colors?.blue,
//         fontWeight: "bold",
     
//     },
//     dots: {
//         flexDirection: "row",
//         alignSelf: "center",
//         marginTop: 25
//     }
// })






import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import colors from '../../components/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window'); // Get screen dimensions dynamically

const Onboarding1 = (props) => {
  return (
    <SafeAreaView style={styles.safeContainer}>
      <View style={styles.container}>
        <ImageBackground
          style={styles.image}
          source={require('../../assets/Onboarding1.png')}
        >
          {/* Logo */}
          <Image
            style={styles.logo}
            source={require('../../assets/BrandLogo.png')}
          />
          {/* Main Image */}
          <Image
            style={styles.onboardimg}
            source={require('../../assets/onboardingimg3.png')}
          />
          {/* Text Section */}
          <View style={styles.textContainer}>
            <Text style={styles.text1}>Get Started With Modern Way</Text>
            <Text style={styles.text2}>of Punching Your Attendance</Text>
          </View>
          {/* Dots Indicator */}
          <View style={styles.dots}>
            <View style={styles.rootdot}></View>
            <View style={styles.dot}></View>
            <View style={styles.dot}></View>
          </View>
          {/* Next Button */}
          <TouchableOpacity
            onPress={() => props.navigation.navigate('Onboarding2')}
          >
            <Text style={styles.next}>Next</Text>
          </TouchableOpacity>
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default Onboarding1;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: colors.white, // Ensuring proper background handling
  },
  container: {
    flex: 1,
  },
  image: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: width * 0.3,
    height: undefined,
    aspectRatio: 1,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: height * 0.05,
  },
  onboardimg: {
    width: width * 0.8,
    height: undefined,
    aspectRatio: 16 / 9,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: height * 0.05,
  },
  textContainer: {
    marginTop: height * 0.05,
    alignItems: 'center',
  },
  text1: {
    color: colors?.brown,
    fontSize: width * 0.06,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text2: {
    color: colors?.brown,
    fontSize: width * 0.06,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: height * 0.01,
  },
  dots: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: height * 0.05,
  },
  rootdot: {
    width: width * 0.05,
    height: width * 0.025,
    backgroundColor: colors?.blue,
    borderRadius: width * 0.0125,
    marginHorizontal: width * 0.02,
  },
  dot: {
    width: width * 0.03,
    height: width * 0.03,
    backgroundColor: colors?.dotcolor,
    borderRadius: width * 0.015,
    marginHorizontal: width * 0.02,
  },
  next: {
    marginTop: height * 0.07, // Increased spacing to move button lower
    alignSelf: 'flex-end',
    marginRight: width * 0.05,
    fontSize: width * 0.045, // Slightly increased for better readability
    color: colors?.blue,
    fontWeight: 'bold',
  },
});
