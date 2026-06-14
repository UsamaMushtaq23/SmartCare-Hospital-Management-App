import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { getAppointments, getPatients } from './utils/storage';

export default function HomeScreen() {
  const router = useRouter();
  const [totalPatients, setTotalPatients]         = useState(0);
  const [todayAppointments, setTodayAppointments] = useState(0);
  const [pendingCount, setPendingCount]           = useState(0);
  const [confirmedCount, setConfirmedCount]       = useState(0);

  const today = new Date().toLocaleDateString('en-PK', { day: '2-digit', month: 'long', year: 'numeric' });

  const loadStats = async () => {
    const patients     = await getPatients();
    const appointments = await getAppointments();
    const todayAppts   = appointments.filter(a => a.date === today);
    setTotalPatients(patients.length);
    setTodayAppointments(todayAppts.length);
    setPendingCount(appointments.filter(a => a.status === 'Pending').length);
    setConfirmedCount(appointments.filter(a => a.status === 'Confirmed').length);
  };

  useFocusEffect(useCallback(() => { loadStats(); }, []));

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => router.replace('./login'),
        },
      ]
    );
  };

  const QUICK_ACTIONS = [
    { label: 'Register Patient',    icon: '🧑‍⚕️', route: '/registerPatient' },
    { label: 'Book Appointment',    icon: '📅',   route: '/bookAppointment' },
    { label: 'Appointment History', icon: '📋',   route: '/appointmentHistory' },
    { label: 'Doctor List',         icon: '🏥',   route: '/doctorList' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header with Logout */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>SmartCare</Text>
          <Text style={styles.headerSub}>Hospital Management</Text>
          <Text style={styles.headerDate}>{today}</Text>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutIcon}>⎋</Text>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Stats */}
      <Text style={styles.sectionTitle}>Today's Overview</Text>
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: '#1a3c8f' }]}>
          <Text style={styles.statNumber}>{totalPatients}</Text>
          <Text style={styles.statLabel}>Total Patients</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#0a7d6e' }]}>
          <Text style={styles.statNumber}>{todayAppointments}</Text>
          <Text style={styles.statLabel}>Today's Appointments</Text>
        </View>
      </View>
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: '#e67e22' }]}>
          <Text style={styles.statNumber}>{pendingCount}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#27ae60' }]}>
          <Text style={styles.statNumber}>{confirmedCount}</Text>
          <Text style={styles.statLabel}>Confirmed</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.actionsGrid}>
        {QUICK_ACTIONS.map((action) => (
          <TouchableOpacity
            key={action.route}
            style={styles.actionCard}
            onPress={() => router.push(action.route as any)}
          >
            <Text style={styles.actionIcon}>{action.icon}</Text>
            <Text style={styles.actionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:    { flex: 1, backgroundColor: '#f0f4ff' },
  header:       { backgroundColor: '#1a3c8f', padding: 24, paddingTop: 48, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  headerTitle:  { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  headerSub:    { fontSize: 14, color: '#a8c0ff', marginTop: 2 },
  headerDate:   { fontSize: 13, color: '#c5d0ff', marginTop: 6 },
  logoutBtn:    { backgroundColor: '#ffffff22', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, alignItems: 'center' },
  logoutIcon:   { fontSize: 20, color: '#fff' },
  logoutText:   { fontSize: 12, color: '#fff', marginTop: 2, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#333', margin: 16, marginBottom: 8 },
  statsRow:     { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginBottom: 12 },
  statCard:     { flex: 1, borderRadius: 14, padding: 18, alignItems: 'center' },
  statNumber:   { fontSize: 32, fontWeight: 'bold', color: '#fff' },
  statLabel:    { fontSize: 12, color: '#ffffffcc', marginTop: 4, textAlign: 'center' },
  actionsGrid:  { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 12, paddingBottom: 32 },
  actionCard:   { width: '47%', backgroundColor: '#fff', borderRadius: 14, padding: 20, alignItems: 'center', elevation: 2 },
  actionIcon:   { fontSize: 32, marginBottom: 8 },
  actionLabel:  { fontSize: 13, fontWeight: '600', color: '#1a3c8f', textAlign: 'center' },
});