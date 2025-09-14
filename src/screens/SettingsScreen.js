import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const SettingsScreen = () => {
  const [dailyGoal, setDailyGoal] = useState('');

  const handleSave = () => {
    // Logic to save the daily goal
    console.log('Daily goal saved:', dailyGoal);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.label}>Daily Water Intake Goal (in liters):</Text>
      <TextInput
        style={styles.input}
        value={dailyGoal}
        onChangeText={setDailyGoal}
        keyboardType="numeric"
      />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
  },
});

export default SettingsScreen;