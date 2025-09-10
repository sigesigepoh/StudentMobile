import React, { useState } from 'react';
import { View, TextInput, Button, Text } from 'react-native';

export default function FormScreen({ navigation }) {
  const [student_id, setStudentId] = useState('');
  const [full_name, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [year_level, setYearLevel] = useState('');
  const [date_registered, setDateRegistered] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text>Student ID:</Text>
      <TextInput value={student_id} onChangeText={setStudentId} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Full Name:</Text>
      <TextInput value={full_name} onChangeText={setFullName} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Course:</Text>
      <TextInput value={course} onChangeText={setCourse} style={{ borderWidth: 1, marginBottom: 10 }} />
      <Text>Year Level:</Text>
      <TextInput value={year_level} onChangeText={setYearLevel} style={{ borderWidth: 1, marginBottom: 10 }} keyboardType="numeric" />
      <Text>Date Registered:</Text>
      <TextInput value={date_registered} onChangeText={setDateRegistered} style={{ borderWidth: 1, marginBottom: 10 }} placeholder="YYYY-MM-DD" />
      <Button
        title="Submit"
        onPress={() =>
          navigation.navigate('Confirmation', {
            student_id,
            full_name,
            course,
            year_level,
            date_registered,
          })
        }
      />
    </View>
  );
}