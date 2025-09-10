import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function FormScreen({ navigation }) {
    const [student, setStudent] = useState({
        student_id: '',
        full_name: '',
        course: '',
        year_level: '',
    });

    return (
        <View style={styles.container}>
            <Text>student_id</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Student ID"
                value={student.student_id}
                onChangeText={text => setStudent({ ...student, student_id: text })}
            />
            <Text>full_name</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Full Name"
                value={student.full_name}
                onChangeText={text => setStudent({ ...student, full_name: text })}
            />
            <Text>course</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Course"
                value={student.course}
                onChangeText={text => setStudent({ ...student, course: text })}
            />
            <Text>year_level</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter Year Level"
                value={student.year_level}
                onChangeText={text => setStudent({ ...student, year_level: text })}
            />
            <Button title="Submit" onPress={() => navigation.navigate('Confirmation', { student })} />
        </View>
    );
}