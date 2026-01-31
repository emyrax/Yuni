import React, { useState, useCallback } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  TouchableOpacity, 
  Image, 
  SafeAreaView, 
  StatusBar,
  Dimensions,
  RefreshControl,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

// Mock Data
const INITIAL_POSTS = [
  {
    id: '1',
    user: 'Sarah Jenkins',
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    timestamp: '2h ago',
    circle: '@Physics',
    content: 'Can someone explain the Schrödinger equation in simple terms for my finals? I am struggling with the probability density interpretation... 🧬 #physics #help',
    stats: { likes: 124, comments: 42, shares: 15 },
    type: 'question'
  },
  {
    id: '2',
    user: 'Michael (You)',
    avatar: 'https://i.pravatar.cc/150?u=michael',
    timestamp: 'Just now',
    circle: '@CompSci',
    content: 'Shared this great resource with the circle!',
    nested: {
      user: 'Dave Chen',
      avatar: 'https://i.pravatar.cc/150?u=dave',
      circle: '@CompSci',
      content: 'Finally mastered React Portals! It makes modals so much cleaner. I used to struggle with z-index...'
    },
    stats: { likes: 0, comments: 0, shares: 0 },
    type: 'shared'
  }
];

// Individual Post Component (Memoized for performance)
const PostItem = React.memo(({ item }) => (
  <View style={styles.postCard}>
    <View style={styles.postHeader}>
      <Image source={{ uri: item.avatar }} style={styles.postAvatar} />
      <View style={styles.headerText}>
        <Text style={styles.userName}>{item.user}</Text>
        <Text style={styles.postMeta}>{item.timestamp}  •  <Text style={styles.purpleText}>{item.circle}</Text></Text>
      </View>
    </View>
    
    <Text style={styles.postContent}>{item.content}</Text>
    
    {item.nested && (
      <View style={styles.nestedCard}>
        <View style={styles.postHeader}>
          <Image source={{ uri: item.nested.avatar }} style={styles.nestedAvatar} />
          <Text style={styles.nestedUserName}>{item.nested.user} <Text style={styles.postMeta}>• {item.nested.circle}</Text></Text>
        </View>
        <Text style={styles.nestedContent} numberOfLines={2}>{item.nested.content}</Text>
      </View>
    )}

    <View style={styles.postFooter}>
      <View style={styles.actionRow}>
        <FooterAction icon="heart-outline" count={item.stats.likes} />
        <FooterAction icon="chatbubble-outline" count={item.stats.comments} />
        <FooterAction icon="share-social-outline" count={item.stats.shares} />
      </View>
      <TouchableOpacity hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
        <Ionicons name="bookmark-outline" size={20} color="#666" />
      </TouchableOpacity>
    </View>
  </View>
));

const FooterAction = ({ icon, count }) => (
  <TouchableOpacity style={styles.iconStat}>
    <Ionicons name={icon} size={18} color="#666" />
    <Text style={styles.actionText}>{count}</Text>
  </TouchableOpacity>
);

const ListHeader = () => (
  <View style={styles.headerPadding}>
    <View style={styles.titleRow}>
      <TouchableOpacity style={styles.backButton}>
        <Ionicons name="chevron-back" size={20} color="#fff" />
      </TouchableOpacity>
      <Text style={styles.screenTitle}>Circles</Text>
      <View style={styles.feedToggle}>
        <TouchableOpacity style={styles.activeToggle}><Text style={styles.toggleTextActive}>FEED</Text></TouchableOpacity>
        <TouchableOpacity style={styles.inactiveToggle}><Text style={styles.toggleText}>REELS</Text></TouchableOpacity>
      </View>
    </View>

    <View style={styles.filterRow}>
      <View style={styles.pillActive}>
        <View style={styles.greenDot} />
        <Text style={styles.pillTextActive}>NEWEST</Text>
      </View>
      <TouchableOpacity style={styles.pill}><Text style={styles.pillText}>TRENDS</Text></TouchableOpacity>
      <TouchableOpacity style={styles.pill}><Text style={styles.pillText}>DISCUSSED</Text></TouchableOpacity>
    </View>

    <FlatList 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      style={styles.topicScroll}
      data={['EVERYTHING', '@PHYSICS', '@COMPSCI', '@MATH']}
      renderItem={({ item, index }) => (
        <TouchableOpacity style={index === 0 ? styles.topicActive : styles.topicInactive}>
          <Text style={index === 0 ? styles.topicTextActive : styles.topicText}>{item}</Text>
        </TouchableOpacity>
      )}
      keyExtractor={item => item}
    />
  </View>
);

const CirclesFeed = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [posts, setPosts] = useState(INITIAL_POSTS);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate API Call
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      
      {/* Fixed Top Brand Header */}
      <View style={styles.brandHeader}>
        <View style={styles.logoRow}>
          <View style={styles.logoBox}><Ionicons name="layers" size={18} color="#fff" /></View>
          <Text style={styles.logoText}>UniSphere</Text>
        </View>
        <View style={styles.headerRight}>
          <Ionicons name="notifications-outline" color="#fff" size={24} style={{ marginRight: 15 }} />
          <Image source={{ uri: 'https://i.pravatar.cc/100?u=me' }} style={styles.topAvatar} />
        </View>
      </View>

      <View style={styles.container}>
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <PostItem item={item} />}
          ListHeaderComponent={ListHeader}
          contentContainerStyle={styles.listContent}
          initialNumToRender={5}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          refreshControl={
            <RefreshControl 
              refreshing={refreshing} 
              onRefresh={onRefresh} 
              tintColor="#a855f7" // iOS
              colors={["#a855f7"]} // Android
            />
          }
        />

        {/* Floating Action Button */}
        <TouchableOpacity style={styles.fab} activeOpacity={0.9}>
          <LinearGradient colors={['#a855f7', '#7c3aed']} style={styles.fabInner}>
            <Ionicons name="add" size={32} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

        {/* Glassmorphic Bottom Navigation */}
        <View style={styles.navContainer}>
          <View style={styles.bottomNav}>
            <Ionicons name="home-outline" color="#666" size={24} />
            <Ionicons name="location-outline" color="#666" size={24} />
            <View style={styles.navActive}><Ionicons name="people" color="#fff" size={24} /></View>
            <Ionicons name="mic-outline" color="#666" size={24} />
            <Ionicons name="camera-outline" color="#666" size={24} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000' },
  container: { flex: 1 },
  brandHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10, alignItems: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  logoBox: { backgroundColor: '#a855f7', padding: 8, borderRadius: 10 },
  logoText: { color: '#fff', fontSize: 18, fontWeight: '700', marginLeft: 10 },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  topAvatar: { width: 34, height: 34, borderRadius: 17 },
  
  listContent: { paddingBottom: 150 },
  headerPadding: { paddingHorizontal: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 15 },
  backButton: { backgroundColor: '#1a1a1a', padding: 8, borderRadius: 12, marginRight: 12 },
  screenTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', flex: 1 },
  feedToggle: { flexDirection: 'row', backgroundColor: '#111', borderRadius: 12, padding: 4 },
  activeToggle: { backgroundColor: '#222', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  toggleTextActive: { color: '#fff', fontSize: 11, fontWeight: 'bold' },
  toggleText: { color: '#666', fontSize: 11, fontWeight: 'bold', paddingHorizontal: 12 },

  filterRow: { flexDirection: 'row', marginBottom: 20 },
  pillActive: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#05150a', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#10b98133', marginRight: 10 },
  pill: { backgroundColor: '#0f0f0f', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#222', marginRight: 10 },
  greenDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10b981', marginRight: 6 },
  pillTextActive: { color: '#10b981', fontSize: 12, fontWeight: 'bold' },
  pillText: { color: '#666', fontSize: 12, fontWeight: 'bold' },

  topicScroll: { marginBottom: 20 },
  topicActive: { backgroundColor: '#fff', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 14, marginRight: 10 },
  topicInactive: { backgroundColor: '#111', paddingHorizontal: 20, paddingVertical: 12, borderRadius: 14, marginRight: 10, borderWidth: 1, borderColor: '#222' },
  topicTextActive: { color: '#000', fontWeight: 'bold' },
  topicText: { color: '#555', fontWeight: 'bold' },

  postCard: { backgroundColor: '#0c0c0c', marginHorizontal: 16, borderRadius: 24, padding: 20, marginBottom: 15, borderWidth: 1, borderColor: '#1a1a1a' },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  headerText: { flex: 1 },
  postAvatar: { width: 40, height: 40, borderRadius: 20, marginRight: 12 },
  userName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  postMeta: { color: '#555', fontSize: 12 },
  purpleText: { color: '#a855f7' },
  postContent: { color: '#bbb', fontSize: 14, lineHeight: 20, marginBottom: 15 },
  
  nestedCard: { backgroundColor: '#141414', borderRadius: 16, padding: 12, borderWidth: 1, borderColor: '#222', marginBottom: 15 },
  nestedAvatar: { width: 24, height: 24, borderRadius: 12, marginRight: 8 },
  nestedUserName: { color: '#fff', fontWeight: 'bold', fontSize: 13, flex: 1 },
  nestedContent: { color: '#777', fontSize: 13, marginTop: 4 },

  postFooter: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#1a1a1a', paddingTop: 15 },
  actionRow: { flexDirection: 'row' },
  iconStat: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  actionText: { color: '#555', fontSize: 12, marginLeft: 5 },

  fab: { position: 'absolute', right: 20, bottom: 120, zIndex: 10 },
  fabInner: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  navContainer: { position: 'absolute', bottom: 30, width: width, paddingHorizontal: 20 },
  bottomNav: { flexDirection: 'row', backgroundColor: 'rgba(20,20,20,0.95)', borderRadius: 40, padding: 10, justifyContent: 'space-around', alignItems: 'center', borderWidth: 1, borderColor: '#ffffff15' },
  navActive: { backgroundColor: '#a855f7', padding: 12, borderRadius: 22 }
});

export default CirclesFeed;
