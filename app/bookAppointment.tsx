import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert, ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
  View
} from 'react-native';
import { getBookedSlots, getPatients, Patient, saveAppointment } from './utils/storage';

const DOCTORS = [
  { id: 'Dr. Ahmed',  name: 'Dr. Ahmed',  specialty: 'Cardiologist',      days: 'Mon–Fri' },
  { id: 'Dr. Sara',   name: 'Dr. Sara',   specialty: 'Dermatologist',     days: 'Tue–Sat' },
  { id: 'Dr. Ali',    name: 'Dr. Ali',    specialty: 'General Physician', days: 'Mon–Sat' },
  { id: 'Dr. Fatima', name: 'Dr. Fatima', specialty: 'Pediatrician',      days: 'Mon–Thu' },
];

const ALL_TIMES = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function BookAppointment() {
  const [patients, setPatients]               = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedDoctor, setSelectedDoctor]   = useState<typeof DOCTORS[0] | null>(null);
  const [selectedTime, setSelectedTime]       = useState('');
  const [bookedSlots, setBookedSlots]         = useState<string[]>([]);
  const [loading, setLoading]                 = useState(false);
  const [slotsLoading, setSlotsLoading]       = useState(false);

  const today = new Date().toLocaleDateString('en-PK', { day: '2-digit', month: 'long', year: 'numeric' });

  useEffect(() => { getPatients().then(setPatients); }, []);

  useEffect(() => {
    if (selectedDoctor) {
      setSlotsLoading(true);
      getBookedSlots(selectedDoctor.id, today)
        .then(setBookedSlots)
        .finally(() => setSlotsLoading(false));
      setSelectedTime('');
    }
  }, [selectedDoctor]);

  const handleBook = async () => {
    if (!selectedPatient || !selectedDoctor || !selectedTime) {
      Alert.alert('Incomplete', 'Please select a patient, doctor, and time slot');
      return;
    }
    setLoading(true);
    try {
      await saveAppointment({
        patientName: selectedPatient.name,
        doctorName:  selectedDoctor.name,
        date:        today,
        time:        selectedTime,
        status:      'Pending',
      });
      Alert.alert(
        'Appointment Booked',
        `${selectedPatient.name}'s appointment with ${selectedDoctor.name} at ${selectedTime} is Pending confirmation.`
      );
      setSelectedPatient(null);
      setSelectedDoctor(null);
      setSelectedTime('');
      setBookedSlots([]);
    } catch {
      Alert.alert('Error', 'Failed to book appointment. Check internet connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Book Appointment</Text>
      <Text style={styles.dateText}>Date: {today}</Text>

      {/* Patient Select */}
      <Text style={styles.label}>Select Patient</Text>
      {patients.length === 0 ? (
        <Text style={styles.empty}>No patients found. Please register a patient first.</Text>
      ) : (
        patients.map((p) => (
          <TouchableOpacity
            key={p.id}
            style={[styles.optionCard, selectedPatient?.id === p.id && styles.selected]}
            onPress={() => setSelectedPatient(p)}
          >
            <Text style={styles.optionText}>{p.name}</Text>
            <Text style={styles.optionSub}>Age: {p.age}{p.phone ? `  ·  ${p.phone}` : ''}</Text>
          </TouchableOpacity>
        ))
      )}

      {/* Doctor Select */}
      <Text style={styles.label}>Select Doctor</Text>
      {DOCTORS.map((d) => {
        const isSelected = selectedDoctor?.id === d.id;
        return (
          <TouchableOpacity
            key={d.id}
            style={[styles.optionCard, isSelected && styles.selected]}
            onPress={() => setSelectedDoctor(d)}
          >
            <View style={styles.doctorRow}>
              <View>
                <Text style={styles.optionText}>{d.name}</Text>
                <Text style={styles.optionSub}>{d.specialty}  ·  {d.days}</Text>
              </View>
              {isSelected && !slotsLoading && (
                <View style={styles.availBadge}>
                  <Text style={styles.availBadgeText}>
                    {ALL_TIMES.length - bookedSlots.length} slots free
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        );
      })}

      {/* Time Select */}
      {selectedDoctor && (
        <>
          <Text style={styles.label}>Select Time Slot</Text>
          {slotsLoading ? (
            <ActivityIndicator color="#1a3c8f" style={{ marginTop: 10 }} />
          ) : (
            <View style={styles.timeGrid}>
              {ALL_TIMES.map((t) => {
                const isBooked   = bookedSlots.includes(t);
                const isSelected = selectedTime === t;
                return (
                  <TouchableOpacity
                    key={t}
                    disabled={isBooked}
                    style={[
                      styles.timeChip,
                      isBooked   && styles.bookedChip,
                      isSelected && styles.selectedChip,
                    ]}
                    onPress={() => setSelectedTime(t)}
                  >
                    <Text style={[
                      styles.timeText,
                      isBooked   && styles.bookedText,
                      isSelected && styles.selectedChipText,
                    ]}>
                      {t}
                    </Text>
                    {isBooked && <Text style={styles.bookedLabel}>Booked</Text>}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </>
      )}

      <TouchableOpacity
        style={[styles.bookBtn, loading && { opacity: 0.7 }]}
        onPress={handleBook}
        disabled={loading}
      >
        <Text style={styles.bookBtnText}>
          {loading ? 'Booking...' : 'Confirm Appointment'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:        { flex: 1, padding: 16, backgroundColor: '#f0f4ff' },
  heading:          { fontSize: 22, fontWeight: 'bold', color: '#1a3c8f', marginBottom: 4 },
  dateText:         { color: '#555', fontStyle: 'italic', marginBottom: 8 },
  label:            { fontSize: 15, fontWeight: '600', color: '#333', marginTop: 16, marginBottom: 8 },
  optionCard:       { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginBottom: 8, borderWidth: 2, borderColor: 'transparent', elevation: 1 },
  selected:         { borderColor: '#1a3c8f', backgroundColor: '#e8eeff' },
  optionText:       { fontSize: 15, fontWeight: '600', color: '#222' },
  optionSub:        { fontSize: 13, color: '#666', marginTop: 2 },
  doctorRow:        { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  availBadge:       { backgroundColor: '#27ae60', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  availBadgeText:   { color: '#fff', fontSize: 12, fontWeight: '600' },
  timeGrid:         { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeChip:         { backgroundColor: '#fff', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 16, borderWidth: 1, borderColor: '#c5d0f5', alignItems: 'center' },
  selectedChip:     { backgroundColor: '#1a3c8f', borderColor: '#1a3c8f' },
  bookedChip:       { backgroundColor: '#f5f5f5', borderColor: '#ddd' },
  timeText:         { color: '#333', fontWeight: '500' },
  selectedChipText: { color: '#fff' },
  bookedText:       { color: '#bbb' },
  bookedLabel:      { fontSize: 10, color: '#bbb', marginTop: 2 },
  bookBtn:          { backgroundColor: '#1a3c8f', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 24, marginBottom: 40 },
  bookBtnText:      { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  empty:            { color: '#888', fontStyle: 'italic', marginBottom: 8 },
});