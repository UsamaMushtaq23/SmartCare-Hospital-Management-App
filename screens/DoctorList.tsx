import React from 'react';
import { Text, View } from 'react-native';

export default function DoctorList() {
  return (
    <View style={{ padding: 20 }}>
      <Text>Doctors List</Text>
      <Text>- Dr. Ahmed (Cardiologist)</Text>
      <Text>- Dr. Sara (Dermatologist)</Text>
      <Text>- Dr. Ali (General Physician)</Text>
    </View>
  );
}