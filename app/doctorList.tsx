import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const DOCTORS = [
  { id: '1', name: 'Dr. Ahmed',  specialty: 'Cardiologist',      timing: 'Mon–Fri: 9am–1pm',  fee: 'Rs. 1500' },
  { id: '2', name: 'Dr. Sara',   specialty: 'Dermatologist',     timing: 'Tue–Sat: 2pm–6pm',  fee: 'Rs. 1200' },
  { id: '3', name: 'Dr. Ali',    specialty: 'General Physician', timing: 'Mon–Sat: 10am–4pm', fee: 'Rs. 800'  },
  { id: '4', name: 'Dr. Fatima', specialty: 'Pediatrician',      timing: 'Mon–Thu: 11am–3pm', fee: 'Rs. 1000' },
];

const COLORS = ['#1a3c8f', '#0a7d6e', '#8f3a1a', '#5a1a8f'];

export default function DoctorList() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Our Doctors</Text>
      <FlatList
        data={DOCTORS}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[styles.card, { borderLeftColor: COLORS[index % COLORS.length] }]}>
            <View style={[styles.avatar, { backgroundColor: COLORS[index % COLORS.length] }]}>
              <Text style={styles.avatarText}>{item.name.split(' ')[1][0]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.specialty}>{item.specialty}</Text>
              <Text style={styles.meta}>Available: {item.timing}</Text>
              <Text style={styles.fee}>Consultation Fee: {item.fee}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, padding: 16, backgroundColor: '#f0f4ff' },
  heading:    { fontSize: 22, fontWeight: 'bold', color: '#1a3c8f', marginBottom: 16 },
  card:       { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', elevation: 2, borderLeftWidth: 5 },
  avatar:     { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 20 },
  name:       { fontSize: 16, fontWeight: 'bold', color: '#222' },
  specialty:  { fontSize: 14, color: '#555', marginTop: 2 },
  meta:       { fontSize: 12, color: '#777', marginTop: 4 },
  fee:        { fontSize: 13, color: '#1a3c8f', fontWeight: '600', marginTop: 2 },
});