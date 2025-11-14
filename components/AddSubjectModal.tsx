import {Button, Modal, StyleSheet, Text, TextInput, View} from "react-native";
import {useState} from "react";
import {Colors} from "../constants/Colors";


const AddSubjectModal = (props) => {

    const [subjectInput, setSubjectInput] = useState("")
    const [weeklyGoalInput, setWeeklyGoalInput] = useState("")

    const addSubjectHandler = () => {
        props.onAddSubject(subjectInput.trim(), Number(weeklyGoalInput) || 0);
        setSubjectInput("");
        setWeeklyGoalInput("");
        props.onCancel();
    };

    const isNumeric = (value: string) => {
        const n = Number(value);
        return !isNaN(n) && n > 0;
    };

    return (
        <Modal visible={props.visible} transparent animationType="fade">
            <View style={styles.overlay}>
                <View style={styles.box}>
                    <View style={styles.inputContainer}>
                        <Text style={styles.header}>Add a New Subject</Text>

                        <Text style={styles.inputHeader}>Subject Name</Text>
                        <TextInput
                            onChangeText={setSubjectInput}
                            value={subjectInput}
                            placeholder="e.g., Mathematics"
                            style={styles.input}
                            required
                        />

                        <Text style={styles.inputHeader}>Weekly goal</Text>
                        <TextInput
                            onChangeText={setWeeklyGoalInput}
                            value={weeklyGoalInput}
                            placeholder="Weekly Goal (hours)"
                            keyboardType="numeric"
                            style={styles.input}
                        />
                    </View>

                    <View style={styles.buttonContainer}>
                        <View style={styles.buttonWrapper}>
                            <Button title="Cancel" color={Colors.danger} onPress={props.onCancel} />
                        </View>
                        <View style={styles.buttonWrapper}>
                            <Button title="Add Subject" color={Colors.primary} onPress={addSubjectHandler}
                                    disabled={!subjectInput.trim() || !weeklyGoalInput.trim() || !isNumeric(weeklyGoalInput)} />
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    )

}

export default AddSubjectModal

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