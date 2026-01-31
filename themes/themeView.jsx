import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {Link} from "expo-router"

import styles from "../styles/styles.js";
import homeStyles from"../styles/home.style.js"

export const ThemeView = ({style, children, ...props }) => {
  return (
    <LinearGradient
      
      style={[styles.container, style]}
      {...props}
    >
      {children} 
    </LinearGradient>
  );
};

export const ThemeText = ({ style, children, ...props }) => {
  return (
    <Text style={[localStyles.text, style]} {...props}>
      {children}
    </Text>
  );
};

export const ThemeSBtn = ({ style, children, ...props }) => {
  return (
    <TouchableOpacity style={[styles.secondaryBtn, style]} {...props}>
      {children}
    </TouchableOpacity>
  );
};

export const ThemeGCard = ({style,children, ...props})=>{
          <LinearGradient
          colors={['#4f46e5', '#a855f7']}
          style={[style]} {...props}
         >
             {children}
            </LinearGradient>
}
