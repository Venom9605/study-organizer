import React, {useEffect, useState} from 'react';
import {StudySession, Subject} from "../../types";
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {storageUtils} from "../../utils/storage";
import AddSubjectModal from "../../components/AddSubjectModal"
import AddButton from "../../components/AddButton";
import SubjectCard from "../../components/SubjectCard";
import { useIsFocused } from '@react-navigation/native';
import {Ionicons} from "@expo/vector-icons";

const Subjects = () => {

    const [subjects, setSubjects] = useState<Subject[]>([]);
    const [sessions, setSessions] = useState<StudySession[]>([])
    const [isModalVisible, setIsModalVisible] = useState(false);
    const isFocused = useIsFocused();

    const startAddSubjectHandler = () => {
        setIsModalVisible(true);
    }

    const endAddSubjectHandler = () => {
        setIsModalVisible(false);
    }

    const COLORS = [
        "#F94144", "#ff5e07", "#ffd500",
        "#8eff36", "#0089ff", "#c900ff",
        "#00ffe8", "#ff0098", "#000000"
    ];

    const getRandomColor = () => {
        return COLORS[Math.floor(Math.random() * COLORS.length)];
    };

    const addSubjectHandler = async (subjectName: string, weeklyGoal: number) => {
        const newSubject: Subject = {
            id: Date.now().toString(),
            name: subjectName,
            weeklyGoal: weeklyGoal,
            createdAt: new Date().toISOString(),
            color: getRandomColor()
        };

        const updated = [...subjects, newSubject];
        setSubjects(updated);
        await storageUtils.saveSubjects(updated);
    };

    const deleteSubjectHandler = async (subjectId: string) => {
        const updatedSubjects = subjects.filter(s => s.id !== subjectId);
        setSubjects(updatedSubjects);
        await storageUtils.saveSubjects(updatedSubjects);

        const updatedSessions = sessions.filter(s => s.subjectId !== subjectId);
        setSessions(updatedSessions);
        await storageUtils.saveSessions(updatedSessions);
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

            {subjects.length === 0 ? (
                <View style={styles.emptyPage}>
                    <Ionicons name={"book-outline"} size={100} color={"#838383"}></Ionicons>
                    <Text style={styles.emptyPageText}>No subjects yet</Text>
                </View>
            ) : (
                <View style={styles.subjectContainer}>
                    <FlatList
                        data={subjects}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View style={styles.subject}>
                                <SubjectCard
                                    subject={item}
                                    sessions={sessions}
                                    onDelete={() => deleteSubjectHandler(item.id)}
                                />
                            </View>
                        )}
                    />
                </View>
                )}

            <AddButton onPress={startAddSubjectHandler} style={styles.addButton}/>

            <AddSubjectModal visible={isModalVisible} onAddSubject={addSubjectHandler} onCancel={endAddSubjectHandler} />

        </View>
    );
};

export default Subjects;

const styles = StyleSheet.create({
    addButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
    },
    container: {
        flex: 1
    },
    subjectContainer: {
        flex: 1,
        marginTop: 15
    },
    subject: {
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
    }


})