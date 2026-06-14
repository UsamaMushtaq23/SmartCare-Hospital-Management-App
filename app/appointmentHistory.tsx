import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Modal, Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Appointment, deleteAppointment, getAppointments, updateAppointmentStatus } from './utils/storage';
const STATUS_COLORS: Record<Appointment['status'], string> = {
  Pending:   '#e67e22',
  Confirmed: '#27ae60',
  Done:      '#7f8c8d',
};

export default function AppointmentHistory() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selected, setSelected]         = useState<Appointment | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const load = async () => {
    const data = await getAppointments();
    setAppointments([...data].reverse());
  };

  useFocusEffect(useCallback(() => { load(); }, []));

  const handleDelete = (id: string) => {
    Alert.alert('Delete Appointment', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await deleteAppointment(id); load(); } }
    ]);
  };

  const handleStatusChange = async (status: Appointment['status']) => {
    if (!selected) return;
    await updateAppointmentStatus(selected.id, status);
    setModalVisible(false);
    setSelected(null);
    load();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Appointment History</Text>
      <Text style={styles.count}>Total: {appointments.length} appointment(s)</Text>

      {appointments.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No appointments found</Text>
          <Text style={styles.emptyHint}>Book an appointment from the Book Appointment screen</Text>
        </View>
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <View style={styles.cardHeader}>
                  <Text style={styles.patient}>{item.patientName}</Text>
                  <TouchableOpacity
                    style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[item.status] }]}
                    onPress={() => { setSelected(item); setModalVisible(true); }}
                  >
                    <Text style={styles.statusText}>{item.status} ▾</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.doctor}>Doctor: {item.doctorName}</Text>
                <Text style={styles.meta}>Date: {item.date}  |  Time: {item.time}</Text>
              </View>
              <TouchableOpacity onPress={() => handleDelete(item.id)} style={{ paddingLeft: 8 }}>
                <Text style={{ fontSize: 20 }}>🗑️</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      {/* Status Change Modal */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setModalVisible(false)}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Update Status</Text>
            {(['Pending', 'Confirmed', 'Done'] as Appointment['status'][]).map((s) => (
              <TouchableOpacity
                key={s}
                style={[styles.modalBtn, { backgroundColor: STATUS_COLORS[s] }]}
                onPress={() => handleStatusChange(s)}
              >
                <Text style={styles.modalBtnText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, padding: 16, backgroundColor: '#f0f4ff' },
  heading:     { fontSize: 22, fontWeight: 'bold', color: '#1a3c8f', marginBottom: 4 },
  count:       { color: '#666', marginBottom: 16, fontSize: 13 },
  card:        { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 12, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  cardHeader:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  patient:     { fontSize: 16, fontWeight: 'bold', color: '#222' },
  doctor:      { fontSize: 14, color: '#444', marginTop: 2 },
  meta:        { fontSize: 12, color: '#888', marginTop: 4 },
  statusBadge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  statusText:  { color: '#fff', fontSize: 12, fontWeight: '600' },
  emptyBox:    { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 80 },
  emptyText:   { fontSize: 16, color: '#888', fontWeight: '600' },
  emptyHint:   { fontSize: 13, color: '#aaa', marginTop: 8, textAlign: 'center' },
  overlay:     { flex: 1, backgroundColor: '#00000066', justifyContent: 'center', alignItems: 'center' },
  modal:       { backgroundColor: '#fff', borderRadius: 16, padding: 24, width: 260 },
  modalTitle:  { fontSize: 16, fontWeight: 'bold', color: '#222', marginBottom: 16, textAlign: 'center' },
  modalBtn:    { borderRadius: 10, padding: 12, marginBottom: 10, alignItems: 'center' },
  modalBtnText:{ color: '#fff', fontWeight: '600', fontSize: 15 },
});