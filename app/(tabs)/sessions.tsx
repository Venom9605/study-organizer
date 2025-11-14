import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import AddButton from "../../components/AddButton";
import {StudySession, Subject} from "../../types";
import AddSessionModal from "../../components/AddSessionModal";
import {storageUtils} from "../../utils/storage";
import SessionCard from "../../components/SessionCard";
import { useIsFocused } from '@react-navigation/native';
import {Ionicons} from "@expo/vector-icons";

const Sessions = () => {

    const [sessions, setSessions] = useState<StudySession[]>([])
    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [isModalVisible, setIsModalVisible] = useState(false);
    const isFocused = useIsFocused();

    const startAddSessionHandler = () => {
        setIsModalVisible(true);
    }

    const endAddSessionHandler = () => {
        setIsModalVisible(false);
    }

    const addSessionHandler = async (subjectId: string, duration: number, note: string) => {
        const newSession: StudySession = {
            id: Date.now().toString(),
            subjectId: subjectId,
            duration: duration,
            date: new Date().toISOString(),
            note: note,
            createdAt: new Date().toISOString(),
        };

        const updated = [...sessions, newSession];
        setSessions(updated);
        await storageUtils.saveSessions(updated);
    };

    const deleteSessionHandler = async (sessionId: string) => {
        const updated = sessions.filter(s => s.id !== sessionId);
        setSessions(updated);
        await storageUtils.saveSessions(updated);
    }

    const load = async () => {
        const subs = await storageUtils.loadSubjects();
        const sess = await storageUtils.loadSessions();
        setSubjects(subs);
        setSessions(sess);
    };

    useEffect(() => {
        if (isFocused) load();
    }, [isFocused]);


    // noinspection TypeScriptValidateTypes
    return (
        <View style={styles.container}>
            {sessions.length === 0 ? (
                <View style={styles.emptyPage}>
                    <Ionicons name={"time-outline"} size={100} color={"#838383"}></Ionicons>
                    <Text style={styles.emptyPageText}>No sessions yet</Text>
                    <Text style={styles.emptyPageMotivationText}>Start tracking your study time!</Text>
                </View>
            ) : (
                <View style={styles.sessionContainer}>
                    <FlatList
                        data={sessions}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.session}>
                                <SessionCard
                                    subjects={subjects}
                                    session={item}
                                    onDelete={() => deleteSessionHandler(item.id)}
                                />
                            </View>
                        )}
                    />
                </View>
            )}

            <AddButton onPress={startAddSessionHandler} style={styles.addButton}/>

            <AddSessionModal
                visible={isModalVisible}
                onAddSession={addSessionHandler}
                onCancel={endAddSessionHandler}
                subjects={subjects}
            />
        </View>
    );
};

export default Sessions;

const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    sessionContainer: {
        marginTop: 15
    },
    addButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
    },
    session: {
        width: '90%',
        alignSelf: 'center',
    },
    emptyPage: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 50
    },
    emptyPageText: {
        fontWeight: "bold",
        fontSize: 20,
        paddingTop: 10
    },
    emptyPageMotivationText: {
        paddingTop: 10,
        fontWeight: 300
    }
})