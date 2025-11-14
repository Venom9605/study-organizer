import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity, Alert} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import {StudySession, Subject} from '../types';
import { Colors } from '../constants/Colors';
import {ProgressBar} from "react-native-paper";

const SubjectCard = ({ subject, onDelete, sessions }: {
    subject: Subject;
    onDelete: () => void;
    sessions: StudySession[] }) => {

    const subjectStudiedMinutes = sessions
        .filter(s => s.subjectId === subject.id)
        .reduce((sum, s) => sum + (s.duration || 0), 0);
    const subjectStudiedHours = subjectStudiedMinutes / 60;

    const percentOfGoal = subject.weeklyGoal > 0
        ? Math.min(100, (subjectStudiedHours / subject.weeklyGoal) * 100)
        : 0;

    const confirmDelete = () => {
        Alert.alert(
            'Delete subject',
            `Are you sure you want to delete "${subject.name}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: onDelete },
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

            <Text style={styles.goal}>
                {subjectStudiedHours.toFixed(1)}h / {subject.weeklyGoal}h this week
            </Text>

            <View style={styles.progressRow}>
                <View style={styles.progressWrap}>
                    <ProgressBar
                        progress={percentOfGoal / 100}
                        color={Colors.secondary}
                        style={styles.progress}
                    />
                </View>
                <Text style={styles.percent}>{percentOfGoal.toFixed()}%</Text>
            </View>
        </View>
    );
};

export default SubjectCard;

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
    progressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    progressWrap: {
        flex: 1,
        marginRight: 8,
    },
    progress: {
        height: 8,
        borderRadius: 8,
    },
    percent: {
        width: 44,
        textAlign: 'right',
        fontWeight: '600',
    },
    goal: {
        paddingTop: 16,
        fontWeight: 300
    }
});
