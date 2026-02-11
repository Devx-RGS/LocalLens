import Colors from "@/services/Colors";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {

  const navigation = useNavigation();
  useEffect(()=>{
    navigation.setOptions({
      headerShown: false
    })
  }, [])
  return (
    <View
    style = {styles.container}
    >
      <Image source={require('../assets/images/welcome.png')}
      style={{
        width: 385,
        height: 500,
        marginBottom: 25
      }}
      />
      <View style={{
        padding:20,
        backgroundColor: Colors.WHITE,
        margin:20,
        borderRadius: 20
      }}>
        <Text style={{
          fontFamily: 'appFont',
          fontSize: 20,
          textAlign: 'center'
        }}>Discover thousands of local businesses all in one place</Text>
      
      <View style={[styles.button,{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 3
      }]}>
        <Image source={require('../assets/images/google.png')}
        style={{
          width: 40,
          height: 40
        }}
        />
        <Text style={{
          fontFamily: 'appFont',
          fontSize: 18,
          textAlign: 'center'
        }}>Sign in with Google</Text>
      </View>

      <View style={[styles.button, {backgroundColor: Colors.PRIMARY, borderColor: Colors.PRIMARY}]}>
      <Text style={{
        fontFamily: 'appFont',
        fontSize: 18,
        textAlign: 'center',
        color:Colors.WHITE
      }}>Skip</Text>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
      backgroundColor:Colors.PRIMARY
    },

    button: {
      borderWidth: 1,
      borderRadius: 99,
      padding: 15,
      marginTop: 15
    }
});
