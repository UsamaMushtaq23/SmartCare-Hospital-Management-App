import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SmartCare Dashboard</Text>

      <Button title="Register Patient"
        onPress={() => navigation.navigate('RegisterPatient')} />

      <Button title="Book Appointment"
        onPress={() => navigation.navigate('BookAppointment')} />

      <Button title="Doctor List"
        onPress={() => navigation.navigate('DoctorList')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' }
});