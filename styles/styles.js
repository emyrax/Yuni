import COLORS from "../constants/Colors.js"
import {StyleSheet, Dimensions} from "react-native"
/* ================= STYLES ================= */
const { height,width} = Dimensions.get("window");

 const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "space-around",
    padding: 5,
    
  },


  logoBlob: {
    margin: 0,
    width: 270,
    height: 330,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.6,
    shadowRadius: 40,
    transform: [{ rotate: "0deg" }],
    padding: 0,
    alignSelf: 'center',
    
  },

  card: {
    boder:'none',
    backgroundColor: COLORS.glass,
    borderRadius: 30,
    padding: 26,
    borderBottomWidth:  1,
    borderColor: COLORS.border,
  },
box: {
    boder:'none',
    backgroundColor: "transparent",
    padding: 0,
    
  },
  title: {
    textAlign: ' center',
    fontSize: 35,
    fontWeight: "300",
    color: "#ffffff",
    alignSelf: "center",
  },
  logoWrapper:{
    
    display: 'flex',
    flex: 2.0,
    justifyContent: 'center',
    flexDirection: 'column',
    
  },

  description: {
    textAlign: ' center',
    fontSize: 14,
    color: COLORS.textSecondary,
    
    alignSelf: 'center',
  },

  primaryBtn: {
    marginTop: 26,
    height: 56,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOpacity: 0.5,
    shadowRadius: 22,
  },

  
  secondaryBtn: {
    marginTop: 14,
    height: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
  },

  
});
export default styles