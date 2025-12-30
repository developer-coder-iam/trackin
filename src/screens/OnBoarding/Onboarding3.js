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

const { width, height } = Dimensions.get('window'); // Get screen dimensions dynamically

const Onboarding3 = props => {
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.image}
        source={require('../../assets/onboard3.png')}>
        {/* Logo */}
        <Image
          style={styles.logo}
          source={require('../../assets/BrandLogo.png')}
        />
        {/* Main Image */}
        <Image
          style={styles.onboardimg}
          source={require('../../assets/onboardingimg1.png')}
        />
        {/* Text Section */}
        <View style={styles.textContainer}>
          <Text style={styles.text1}>Get All Your Work Time Data</Text>
          <Text style={styles.text2}>at Your Finger Tips</Text>
        </View>
        {/* Dots Indicator */}
        <View style={styles.dots}>
          <View style={styles.dot}></View>
          <View style={styles.dot}></View>
          <View style={styles.rootdot}></View>
        </View>
        {/* Login Button */}
        <TouchableOpacity onPress={() => props.navigation.navigate('Login')}>
          <View style={styles.btnbackground}>
            <Text style={styles.next}>LogIn</Text>
          </View>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

export default Onboarding3;

const styles = StyleSheet.create({
  container: {
    flex: 1, // Full screen
  },
  image: {
    flex: 1, // Ensures the ImageBackground takes up the full screen
    resizeMode: 'cover', // Ensures the background image covers the entire screen
    justifyContent: 'center', // Center content vertically
    alignItems: 'center', // Center content horizontally
  },
  logo: {
    width: width * 0.3, // 30% of screen width
    height: undefined, // Height calculated based on aspect ratio
    aspectRatio: 1, // Maintain aspect ratio
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: height * 0.05, // 5% of screen height
  },
  onboardimg: {
    width: width * 0.8, // 80% of screen width
    height: undefined, // Height calculated based on aspect ratio
    aspectRatio: 1, // Circular image (1:1 aspect ratio)
    resizeMode: 'contain',
    alignSelf: 'center',
    borderRadius: width * 0.4, // Half of the width for a perfect circle
    marginTop: height * 0.05, // 5% of screen height
  },
  textContainer: {
    marginTop: height * 0.05, // 5% of screen height
    alignItems: 'center',
  },
  text1: {
    color: colors?.brown,
    fontSize: width * 0.06, // Responsive font size (6% of screen width)
    fontWeight: 'bold',
    textAlign: 'center',
  },
  text2: {
    color: colors?.brown,
    fontSize: width * 0.06, // Responsive font size (6% of screen width)
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: height * 0.01, // 1% of screen height
  },
  dots: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: height * 0.05, // 5% of screen height
  },
  rootdot: {
    width: width * 0.05, // 5% of screen width
    height: width * 0.025, // Half the width
    backgroundColor: colors?.blue,
    borderRadius: width * 0.0125, // Half the height for rounded corners
    marginHorizontal: width * 0.02, // 2% of screen width
  },
  dot: {
    width: width * 0.03, // 3% of screen width
    height: width * 0.03, // Square shape
    backgroundColor: colors?.dotcolor,
    borderRadius: width * 0.015, // Half the width for rounded corners
    marginHorizontal: width * 0.02, // 2% of screen width
  },
  btnbackground: {
    width: width * 0.8, // 80% of screen width
    height: height * 0.07, // 7% of screen height
    backgroundColor: colors?.blue,
    alignSelf: 'center',
    borderRadius: width * 0.04, // Rounded corners
    marginTop: height * 0.05, // 5% of screen height
    justifyContent: 'center',
  },
  next: {
    fontSize: width * 0.04, // Responsive font size (4% of screen width)
    color: colors?.white,
    fontWeight: 'bold',
    alignSelf: 'center',
  },
});
