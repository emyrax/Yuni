import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar, 
  Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

const UTILITIES = [
  { id: '1', title: 'AI Research', icon: 'sparkles', color: '#a855f7', desc: 'Deep dive topics' },
  { id: '2', title: 'File Vault', icon: 'folder-open', color: '#3b82f6', desc: 'Secure storage' },
  { id: '3', title: 'Schedule', icon: 'calendar', color: '#10b981', desc: 'Class timings' },
  { id: '4', title: 'Scanner', icon: 'scan', color: '#f59e0b', desc: 'OCR Documents' },
  { id: '5', title: 'Flashcards', icon: 'layers', color: '#ec4899', desc: 'Spaced repetition' },
  { id: '6', title: 'Translator', icon: 'language', color: '#06b6d4', desc: 'Real-time AI' },
];

const ToolCard = ({ item }) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.7}>
    <View style={[styles.iconContainer, { backgroundColor: `${item.color}20` }]}>
      <Ionicons name={item.icon} size={28} color={item.color} />
    </View>
    <Text style={styles.cardTitle}>{item.title}</Text>
    <Text style={styles.cardDesc}>{item.desc}</Text>
  </TouchableOpacity>
);

const ToolsScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Utility Hub</Text>
          <Text style={styles.title}>Power Tools</Text>
        </View>
        <TouchableOpacity style={styles.settingsBtn}>
          <Ionicons name="settings-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={UTILITIES}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={() => (
          <>
            {/* Featured AI Card */}
            <LinearGradient
              colors={['#1e1b4b', '#312e81']}
              style={styles.featuredCard}
            >
              <View style={styles.featuredInfo}>
                <Text style={styles.featuredTag}>NEW UPDATE</Text>
                <Text style={styles.featuredTitle}>AI Summarizer Pro</Text>
                <Text style={styles.featuredSub}>Convert 2-hour lectures into 5-minute reads instantly.</Text>
                <TouchableOpacity style={styles.featuredBtn}>
                  <Text style={styles.featuredBtnText}>Try Now</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.featuredIconBg}>
                <Ionicons name="mic-outline" size={80} color="rgba(255,255,255,0.1)" />
              </View>
            </LinearGradient>

            <Text style={styles.sectionLabel}>All Utilities</Text>
          </>
        )}
        renderItem={({ item }) => <ToolCard item={item} />}
        columnWrapperStyle={styles.columnWrapper}
      />

      {/* Floating Bottom Navigation */}
      <View style={styles.navWrapper}>
        <View style={styles.bottomNav}>
          <TouchableOpacity><Ionicons name="home-outline" color="#666" size={24} /></TouchableOpacity>
          <TouchableOpacity><Ionicons name="people-outline" color="#666" size={24} /></TouchableOpacity>
          <TouchableOpacity style={styles.navActive}><Ionicons name="grid" color="#fff" size={24} /></TouchableOpacity>
          <TouchableOpacity><Ionicons name="chatbubbles-outline" color="#666" size={24} /></TouchableOpacity>
          <TouchableOpacity><Ionicons name="person-outline" color="#666" size={24} /></TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 24, 
    paddingVertical: 20 
  },
  greeting: { color: '#666', fontSize: 16, fontWeight: '500' },
  title: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  settingsBtn: { backgroundColor: '#111', padding: 12, borderRadius: 15, borderWidth: 1, borderColor: '#222' },
  
  listContent: { paddingHorizontal: 16, paddingBottom: 120 },
  columnWrapper: { justifyContent: 'space-between', marginBottom: 16 },
  
  featuredCard: {
    borderRadius: 30,
    padding: 24,
    marginBottom: 30,
    flexDirection: 'row',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  featuredInfo: { flex: 1, zIndex: 2 },
  featuredTag: { color: '#a855f7', fontWeight: 'bold', fontSize: 12, letterSpacing: 1, marginBottom: 8 },
  featuredTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  featuredSub: { color: '#cbd5e1', fontSize: 14, lineHeight: 20, marginBottom: 16 },
  featuredBtn: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, alignSelf: 'flex-start' },
  featuredBtnText: { color: '#000', fontWeight: 'bold', fontSize: 14 },
  featuredIconBg: { position: 'absolute', right: -10, bottom: -10, zIndex: 1 },

  sectionLabel: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 16, marginLeft: 8 },

  card: { 
    width: COLUMN_WIDTH, 
    backgroundColor: '#0c0c0c', 
    borderRadius: 24, 
    padding: 20, 
    borderWidth: 1, 
    borderColor: '#1a1a1a' 
  },
  iconContainer: { 
    width: 50, 
    height: 50, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 16 
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { color: '#555', fontSize: 12 },

  navWrapper: { position: 'absolute', bottom: 30, left: 20, right: 20 },
  bottomNav: { 
    flexDirection: 'row', 
    backgroundColor: 'rgba(20, 20, 20, 0.95)', 
    borderRadius: 40, 
    padding: 10, 
    justifyContent: 'space-around', 
    alignItems: 'center', 
    borderWidth: 1, 
    borderColor: 'rgba(255, 255, 255, 0.1)' 
  },
  navActive: { backgroundColor: '#a855f7', padding: 12, borderRadius: 22 }
});

export default ToolsScreen;
