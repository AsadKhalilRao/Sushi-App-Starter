import React from "react";
import {StyleSheet,Text,TouchableOpacity,View,} from "react-native"
import {Feather} from "@expo/vector-icons"
import {useRouter} from "expo-router";
export default function CheckoutHeader(){
    const router=useRouter();
    return(
        <View style={styles.container}>
         {/*Back Button*/}
        <TouchableOpacity
        style={styles.iconButton}
        onPress={()=>router.back()}
        >
        <Feather
        name="arrow-left"
        size={22}
        color="#222"
        />
        </TouchableOpacity>
        {/* Title */}
        <Text style={styles.title}>
         Checkout
        </Text>

        {/* Edit Button*/}
        <TouchableOpacity style={styles.iconButton}>
        <Feather
        name="edit-2"
        size={20}
        color='#222'
        />
        </TouchableOpacity>
        </View>
    );
}
const styles=StyleSheet.create({
    container:{
        marginTop:12,
        marginHorizontal:20,
        flexDirection:"row",
        justifyContent:"space-between",
        alignItems:"center",

    },
    iconButton:{
        
    }

})