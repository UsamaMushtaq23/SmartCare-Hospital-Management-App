import {
  addDoc,
  collection,
  deleteDoc, doc,
  getDocs,
  query,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '../firebase';

export type Patient = {
  id: string;
  name: string;
  age: string;
  phone: string;
};

export type Appointment = {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Pending' | 'Confirmed' | 'Done';
};

// ── PATIENTS ──────────────────────────────────────────
export const savePatient = async (patient: Omit<Patient, 'id'>): Promise<void> => {
  await addDoc(collection(db, 'patients'), patient);
};

export const getPatients = async (): Promise<Patient[]> => {
  const snapshot = await getDocs(collection(db, 'patients'));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Patient));
};

export const deletePatient = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, 'patients', id));
};

// ── APPOINTMENTS ──────────────────────────────────────
export const saveAppointment = async (appointment: Omit<Appointment, 'id'>): Promise<void> => {
  await addDoc(collection(db, 'appointments'), appointment);
};

export const getAppointments = async (): Promise<Appointment[]> => {
  const snapshot = await getDocs(collection(db, 'appointments'));
  return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Appointment));
};

export const updateAppointmentStatus = async (id: string, status: Appointment['status']): Promise<void> => {
  await updateDoc(doc(db, 'appointments', id), { status });
};

export const deleteAppointment = async (id: string): Promise<void> => {
  await deleteDoc(doc(db, 'appointments', id));
};

export const getBookedSlots = async (doctorName: string, date: string): Promise<string[]> => {
  const q = query(
    collection(db, 'appointments'),
    where('doctorName', '==', doctorName),
    where('date', '==', date)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map(d => d.data().time);
};