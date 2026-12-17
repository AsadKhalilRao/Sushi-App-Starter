import React, {useState} from "react"
import {
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native"
import {Feather} from "@expo/vector-icons";
interface Props{
    item:{
        image:any;
        title:string;
        description:string;
        price:string;
    }
}
