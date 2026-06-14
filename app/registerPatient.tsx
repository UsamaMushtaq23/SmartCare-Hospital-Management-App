import React, { useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  KeyboardAvoidingView, Platform,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View
} from 'react-native';
import { deletePatient, getPatients, Patient, savePatient } from './utils/storage';

export default function RegisterPatient() {
  const [name, setName]   = useState('');
  const [age, setAge]     = useState('');
  const [phone, setPhone] = useState('');
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading]   = useState(false);

  const loadPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };

  useEffect(() => { loadPatients(); }, []);

  const handleSave = async () => {
    if (!name.trim() || !age.trim()) {
      Alert.alert('Error', 'Name and Age are required');
      return;
    }
    setLoading(true);
    try {
      await savePatient({
        name: name.trim(),
        age: age.trim(),
        phone: phone.trim(),
      });
      setName(''); setAge(''); setPhone('');
      await loadPatients();
      Alert.alert('Success', 'Patient saved successfully!');
    } catch (e) {
      Alert.alert('Error', 'Failed to save patient. Check internet connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert('Delete Patient', 'Are you sure you want to delete this patient?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          try {
            await deletePatient(id);
            loadPatients();
          } catch {
            Alert.alert('Error', 'Failed to delete patient.');
          }
        }
      }
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Text style={styles.heading}>Register Patient</Text>

      <TextInput
        style={styles.input}
        placeholder="Patient Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Age"
        value={age}
        onChangeText={setAge}
        keyboardType="numeric"
      />
      <TextInput
        style={styles.input}
        placeholder="Phone Number (optional)"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <TouchableOpacity style={styles.btn} onPress={handleSave} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Saving...' : 'Save Patient'}</Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>Registered Patients ({patients.length})</Text>

      {patients.length === 0 ? (
        <Text style={styles.empty}>No patients registered yet</Text>
      ) : (
        <FlatList
          data={patients}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardInfo}>Age: {item.age} years</Text>
                {item.phone ? <Text style={styles.cardInfo}>Phone: {item.phone}</Text> : null}
              </View>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteBtn}>🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:  { flex: 1, padding: 16, backgroundColor: '#f0f4ff' },
  heading:    { fontSize: 22, fontWeight: 'bold', color: '#1a3c8f', marginBottom: 16 },
  subheading: { fontSize: 16, fontWeight: '600', color: '#333', marginTop: 20, marginBottom: 8 },
  input:      { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 10, borderColor: '#c5d0f5', borderWidth: 1, fontSize: 15 },
  btn:        { backgroundColor: '#1a3c8f', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 4 },
  btnText:    { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  card:       { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 10, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  cardName:   { fontSize: 16, fontWeight: 'bold', color: '#1a3c8f' },
  cardInfo:   { fontSize: 13, color: '#555', marginTop: 2 },
  deleteBtn:  { fontSize: 22, paddingLeft: 10 },
  empty:      { color: '#888', textAlign: 'center', marginTop: 20, fontStyle: 'italic' },
});