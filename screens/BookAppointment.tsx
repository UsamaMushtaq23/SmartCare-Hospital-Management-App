import React from 'react';
import { Button, Text, View } from 'react-native';

export default function BookAppointment() {
  return (
    <View style={{ padding: 20 }}>
      <Text>Book Appointment Screen</Text>

      <Button
        title="Confirm Appointment"
        onPress={() => alert('Appointment Booked')}
      />
    </View>
  );
}