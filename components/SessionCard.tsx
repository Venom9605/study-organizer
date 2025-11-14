import React from 'react';
import {Alert, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {MaterialIcons} from "@expo/vector-icons";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {Colors} from "../constants/Colors";

const SessionCard = (props) => {
    const subject = props.subjects.find(s => s.id === props.session.subjectId);

    const confirmDelete = () => {
        Alert.alert(
            'Delete session',
            `Are you sure you want to delete this ${subject.name} session?`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: props.onDelete },
            ]
        );
    };

    return (
        <View style={[styles.itemContainer, {borderLeftColor: subject.color}]}>
            <View style={styles.row}>
                <Text style={styles.name}>{subject.name}</Text>
                <TouchableOpacity onPress={confirmDelete}>
                    <MaterialIcons name="delete" size={25} color={Colors.danger} />
                </TouchableOpacity>
            </View>


            <Text style={[styles.item, styles.date]}>{new Date(props.session.createdAt).toLocaleDateString()}</Text>

            <View style={styles.timeRow}>
                <MaterialIcons name="access-time" size={25} />
                <Text style={styles.item}>{props.session.duration} min</Text>
            </View>


            <View style={styles.notesRow}>
                <MaterialCommunityIcons name="file-document-outline" size={25} color={Colors.lightText} />
                <Text style={styles.item}>{props.session.note}</Text>
            </View>

        </View>
    );
};

export default SessionCard;


const styles = StyleSheet.create({
    itemContainer: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
        marginBottom: 10,
        overflow: 'hidden',
        borderLeftWidth: 5,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: {
        fontWeight: 'bold',
        fontSize: 20,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 10,
        paddingBottom: 9,
        paddingTop: 9,
        borderBottomWidth: 0.7,
        borderColor: Colors.gray,
    },
    notesRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    item: {
        color: Colors.lightText,
        fontWeight: 400
    },
    date: {
        fontStyle: "italic"
    }
})