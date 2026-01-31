import React from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons'; // Standard in Expo
import {useRouter} from "expo-router"
import homeStyles from "../../styles/home.style"
const HomeScreen = () => {
 const styles=homeStyles
  const router = useRouter()
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoIcon}>
              <Ionicons name="layers" size={20} color="#fff" />
            </View>
            <Text style={styles.logoText}>UniSphere</Text>
          </View>
          <View style={styles.headerIcons}>
            <Ionicons name="notifications-outline" color="#fff" size={24} style={{ marginRight: 20 }} />
            <Image 
              source={{ uri: 'https://i.pravatar.cc/100' }} 
              style={styles.avatar} 
            />
          </View>
        </View>

        <Text style={styles.greeting}>Hi, MyRaX! 👋</Text>
        <Text style={styles.title}>What's the plan?</Text>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" color="#666" size={20} style={styles.searchIcon} />
          <TextInput 
            placeholder="Ask AI or log @lecture..." 
            placeholderTextColor="#666"
            style={styles.searchInput}
          />
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.glassCardSmall}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardLabel}>Lecture</Text>
              <Ionicons name="trending-up" color="#666" size={18} />
            </View>
            <Text style={styles.statNumber}>282</Text>
            <Text style={styles.statSubText}>
              <Text style={{ color: '#a855f7', fontWeight: 'bold' }}>+32.1%</Text> verified
            </Text>
          </View>

          <View style={[styles.glassCardSmall, styles.borderPurple]}>
            <View style={styles.cardHeader}>
              <Text style={[styles.cardLabel, { color: '#a855f7' }]}>AI MASTERY</Text>
              <Ionicons name="flash" color="#a855f7" size={18} />
            </View>
            <Text style={styles.statNumber}>Level 4</Text>
            <Text style={styles.statSubText}>
              1,240 XP <Text style={{ color: '#a855f7', fontWeight: 'bold' }}>Next: Pro</Text>
            </Text>
          </View>
        </View>

        {/* Challenge Card */}
        <View style={styles.glassCardLarge}>
          <View style={styles.orangeIconBox}>
             <Ionicons name="book" size={32} color="#fff" />
          </View>
          <View style={styles.challengeContent}>
            <Text style={styles.challengeTitle}> Master Challenge</Text>
            <Text style={styles.challengeSub}>Learn  through fun visual Lectures.</Text>
          </View>
          <TouchableOpacity style={styles.chevronButton} onPress={()=>router.push("../mkcourse/course")}>
            <Ionicons name="chevron-forward" color="#666" size={20} />
          </TouchableOpacity>
        </View>

        {/* University AI Assistant Card */}
        <LinearGradient
          colors={['#4f46e5', '#a855f7']}
          style={styles.aiAssistantCard}
        >
          <Text style={styles.aiTitle}>University Assistant</Text>
          <Text style={styles.aiSub}>Talk to your tutor about any subject</Text>
        </LinearGradient>

      </ScrollView>



    </View>
  );
};



export default HomeScreen;
