import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1565C0",
        },
        headerTintColor: "#fff",
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "SmartCare Login",
        }}
      />

      <Stack.Screen
        name="home"
        options={{
          title: "Dashboard",
        }}
      />

      <Stack.Screen
        name="registerPatient"
        options={{
          title: "Register Patient",
        }}
      />

      <Stack.Screen
        name="bookAppointment"
        options={{
          title: "Book Appointment",
        }}
      />

      <Stack.Screen
        name="appointmentHistory"
        options={{
          title: "Appointment History",
        }}
      />

      <Stack.Screen
        name="doctorList"
        options={{
          title: "Doctors",
        }}
      />
    </Stack>
  );
}