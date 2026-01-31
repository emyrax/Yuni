import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

// 1. PLACEHOLDER SCREENS (Fixes "Property doesn't exist" error)
import HomeScreen from "../(tab)/home"
const ExploreScreen = () => <View style={styles.screen}><Text style={styles.text}>Explore</Text></View>;
const CommunityScreen = () => <View style={styles.screen}><Text style={styles.text}>Community</Text></View>;
const LectureScreen = () => <View style={styles.screen}><Text style={styles.text}>lessons</Text></View>;
const AppScreen = () => <View style={styles.screen}><Text style={styles.text}>Apps</Text></View>;

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

// 2. CUSTOM FLOATING TAB BAR
function MyCustomTabBar({ state, descriptors, navigation }) {
  return (
    // SafeAreaView handles the home indicator spacing
    <SafeAreaView edges={['bottom']} style={styles.tabWrapper}>
      <View style={styles.floatingBar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          const icons = {
            Home: 'home', Explore: 'location', Community: 'people', Lecture: 'book', App: 'apps'
          };

          return (
            <TouchableOpacity 
              key={route.key} 
              onPress={onPress} 
              style={[styles.tabItem, isFocused && styles.activeTabItem]}
            >
              <Ionicons 
                name={isFocused ? icons[route.name] : `${icons[route.name]}-outline`} 
                size={22} 
                color={isFocused ? '#FFF' : '#888'} 
              />
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

// 3. MAIN EXPORT (Removed NavigationContainer to fix nesting error)
export default function AppLayout() {
  return (
    <Tab.Navigator
      tabBar={(props) => <MyCustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
        
      <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Lecture" component={LectureScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Community" component={CommunityScreen} />

      <Tab.Screen name="App" component={AppScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  text: { color: 'white' },
  tabWrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
  },
  floatingBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(25, 25, 25, 0.9)', // Translucent dark bar
    width: width * 0.9,
    height: 70,
    borderRadius: 35,
    marginBottom: 30, // Floats above the bottom
    justifyContent: 'space-around',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  tabItem: { padding: 12, borderRadius: 25 },
  activeTabItem: { backgroundColor: '#8A2BE2' }, // Purple highlight from your image
});
