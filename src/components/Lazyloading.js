import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const LazyLoading = () => {
    return (
<View style={{flex:1, justifyContent:"center"}}>

            <View style={styles.loaderContainer}>
                {/* <View>
                <LottieView
                    source={require('../assets/Animation - 1729507479486.json')}
                    autoPlay
                    loop
                    style={styles.loader}
                />
                </View> */}
                <View>
                    <Text style={{alignSelf:'center', fontSize:14, fontWeight:'bold', color:'blue', position: 'absolute', top:-60}}>Loading...</Text>
                </View>
        </View>
        </View>
    );
}

export default LazyLoading;

const styles = StyleSheet.create({

    loaderContainer: {     
        width:'90%',
        height: 140,
        backgroundColor: "#fff",
        elevation:0.5,
        justifyContent:'center',
        alignSelf:'center',
        borderRadius:10
    },
    loader: {
        width: 150, // Adjust width according to your animation
        height: 150, // Adjust height according to your animation.
        alignSelf:'center'
    },
 
});