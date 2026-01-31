import React from 'react';
import { SafeAreaView, Text, StyleSheet,View, ActivityIndicator,TextInput ,Alert} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {useState} from 'react'
import styles from "../../styles/home.style"
import COLORS from "../../constants/Colors"
import {ThemeSBtn,ThemeGCard} from "../../themes/themeView"
export default function Course() {
  const[userCourse ,setUserCourse] =useState("")
  const[isLoading, setisLoading] =useState(false)
  const onGenerateTopic= ()=>{
    
    
  }
  
  
  return (
   
       <SafeAreaView style={styles.container}>
      <View style={localstyle.container}>
      <Text style={[styles.aiTitle, localstyle.aiTitle]}>Create New Course!</Text>
      
      <Text style={[styles.logoText,localstyle.logoText]}>What you want to Learn Today ?  </Text>
         <Text style={[styles.statSubText,localstyle.statSubText]}>Write what course you want to Learn Today [Ex. Eletronics, Fluid Mechanics , Learn programmering, Thermo dynamics (261)...]  ?  </Text>
  <TextInput  style={[localstyle.textInput]} onChangeText={(value)=>{setUserCourse(value)}}
      placeholderTextColor= {COLORS.textSecondary} multiline={true}
      numberOfLine={3}
      selectionColor="rgba(174,8,195,0.772)"
      clearButtonMode="while-editing"
      placeholder="Talk to your tutor about any subject ..."
      />
      <ThemeSBtn onPress={onGenerateTopic}>
        <LinearGradient
          colors={['#4f46e5', '#a855f7']}
          style={[localstyle.aiAssistantCard]}
        >
        {!isLoading? <Text style={styles.aiSub}>
            Generate Topic
            </Text> : <ActivityIndicator size={"small"} color= {COLORS.textMain}/> }
        </LinearGradient>
        </ThemeSBtn>
      <View style={[localstyle.topicView]}>
        <Text style={[localstyle.text]}>
          Select All Topics which you want to include in the course
        </Text>
      </View>
    </View>
       </SafeAreaView>)

   };
   
   


const localstyle = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiTitle:{
    fontSize: 30,
  },
  statSubText:{
    fontSize:13 ,
    color: '#ece3e3',
    paddingHorizontal: 10,
    alignItems: 'center',
  }
,
logoText:{
  color: 'rgb(244,155,255)',
  fontSize: 15,
  fontWeight: '300',
},
textInput: {
    padding: 3,
    height: 100,
    width: "80%",
    color: '#fff',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 10,
    fontSize: 16,
    alignItems: 'flex-start',
  },
aiAssistantCard:{
  borderRadius: 20,
  width: '80%',
  paddingHorizontal: 40, 
  alignItems: 'center', 
  justifyContent: 'center', 
  height: 50,
  marginTop: 10
},
text:{
    fontFamily:"lexend_B",
    color: 'white',
    padding: 10,
  },
  topicView:{
    display: 'none',
  }
});