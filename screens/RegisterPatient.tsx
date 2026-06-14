import React, { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

export default function RegisterPatient() {
  const [name, setName] = useState<string>('');
  const [age, setAge] = useState<string>('');

  return (
    <View style={{ padding: 20 }}>
      <Text>Patient Name</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Age</Text>
      <TextInput
        value={age}
        onChangeText={setAge}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button
        title="Save Patient"
        onPress={() => alert('Patient Saved')}
      />
    </View>
  );
}