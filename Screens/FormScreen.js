import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ConfirmationScreen({ route, navigation }) {
    const { student } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Confirmation</Text>
            <Text>Student ID: {student.student_id}</Text>
            <Text>Full Name: {student.full_name}</Text>
            <Text>Course: {student.course}</Text>
            <Text>Year Level: {student.year_level}</Text>
            <Button title="Back to Form" onPress={() => navigation.goBack()} />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        marginBottom: 16,
    },
});
