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

const Onboarding2 = props => {
  return (
    <View style={styles.container}>
      <ImageBackground
        style={styles.image}
        source={require('../../assets/onboard2.png')}>
        {/* Logo */}
        <Image
          style={styles.logo}
          source={require('../../assets/BrandLogo.png')}
        />
        {/* Main Image */}
        <Image
          style={styles.onboardimg}
          source={require('../../assets/onboardingimg2.png')}
        />
        {/* Text Section */}
        <View style={styles.textContainer}>
          <Text style={styles.text1}>Easily Manage & Track</Text>
          <Text style={styles.text2}>Your Timesheet</Text>
        </View>
        {/* Dots Indicator */}
        <View style={styles.dots}>
          <View style={styles.dot}></View>
          <View style={styles.rootdot}></View>
          <View style={styles.dot}></View>
        </View>
        {/* Navigation Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            onPress={() => props.navigation.navigate('Onboarding1')}>
            <Text style={styles.next}>Previous</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => props.navigation.navigate('Onboarding3')}>
            <Text style={styles.next}>Next</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Onboarding2;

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
    aspectRatio: 16 / 9, // Common aspect ratio for images
    resizeMode: 'contain',
    alignSelf: 'center',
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
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: height * 0.05, // 5% of screen height
    marginHorizontal: width * 0.1, // 5% of screen width
    width: width * 0.8, 
    alignSelf: 'center',
  },
  next: {
    fontSize: width * 0.04, // Responsive font size (4% of screen width)
    color: colors?.blue,
    fontWeight: 'bold',
  },
});