import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {Colors} from "../constants/Colors";

const AddButton = (props) => {
    return (

        <TouchableOpacity style={[styles.button, props.style]} onPress={props.onPress}>
            <Text style={styles.plus}>+</Text>
        </TouchableOpacity>

    );
};

export default AddButton;

const styles = StyleSheet.create({
    button: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    plus: {
        color: 'white',
        fontSize: 30,
    },
})