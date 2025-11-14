import React, {useState} from 'react';
import {Button, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import {Colors} from "../constants/Colors";
import {MaterialIcons} from "@expo/vector-icons";

const AddSessionModal = (props) => {

    const [selectedId, setSelectedId] = useState('');
    const [durationInput, setDurationInput] = useState('');
    const [noteInput, setNoteInput] = useState('');

    const addSessionHandler = () => {
        if (!selectedId) return;
        props.onAddSession(selectedId, Number(durationInput) || 0, noteInput.trim());
        setSelectedId('');
        setDurationInput('');
        setNoteInput('');
        props.onCancel();
    };

    const isNumeric = (value: string) => {
        const n = Number(value);
        return !isNaN(n) && n > 0;
    };

    // noinspection TypeScriptValidateTypes
    return (
        <Modal visible={props.visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.box}>
                    <View style={styles.inputContainer}>

                        <Text style={styles.header}>Select subject</Text>

                        {props.subjects?.map((s) => (
                            <TouchableOpacity
                                key={s.id}
                                onPress={() => setSelectedId(s.id)}
                                accessibilityRole="radio"
                                accessibilityState={{ selected: selectedId === s.id }}
                                style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 6 }}
                            >
                                <MaterialIcons
                                    name={selectedId === s.id ? 'radio-button-checked' : 'radio-button-unchecked'}
                                    size={20}
                                    style={{ marginRight: 8 }}
                                    color={Colors.primary}
                                />
                                <Text>{s.name}</Text>
                            </TouchableOpacity>
                        ))}

                        <Text style={styles.inputHeader}>Duration (minutes)</Text>
                        <TextInput
                            placeholder="e.g., 60"
                            keyboardType="numeric"
                            value={durationInput}
                            onChangeText={setDurationInput}
                            style={styles.input}
                        />

                        <Text style={styles.inputHeader}>Note</Text>
                        <TextInput
                            placeholder="What did you study?"
                            value={noteInput}
                            onChangeText={setNoteInput}
                            style={styles.input}
                            multiline
                            numberOfLines={4}
                        />

                    </View>

                    <View style={styles.buttonContainer}>
                        <View style={styles.buttonWrapper}>
                            <Button title="Cancel" color={Colors.danger} onPress={props.onCancel} />
                        </View>
                        <View style={styles.buttonWrapper}>
                            <Button title="Add Subject" color={Colors.primary} onPress={addSessionHandler}
                                    disabled={!durationInput.trim() || !isNumeric(durationInput)}

                            />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>

    );
};

export default AddSessionModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.3)'
    },
    box: {
        width: '90%',
        padding: 25,
        borderRadius: 15,
        backgroundColor: 'white'
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 16,
    },
    inputContainer: {
        paddingBottom: 20,
        gap: 10
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.gray,
        borderRadius: 5,
    },
    header: {
        paddingBottom: 5,
        fontWeight: "bold",
        fontSize: 20
    },
    inputHeader: {
        fontWeight: "bold",
        fontSize: 15
    },
    buttonWrapper: {
        flex: 1,
    },
});