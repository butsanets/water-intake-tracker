import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WaterIntakeButton from '../components/WaterIntakeButton';
import { WaterIntakeContext } from '../context/WaterIntakeContext';

const HomeScreen = () => {
  const { waterIntake, addWaterIntake } = useContext(WaterIntakeContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Water Intake Tracker</Text>
      <Text style={styles.intake}>Current Intake: {waterIntake} mL</Text>
      <WaterIntakeButton onPress={() => addWaterIntake(250)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  intake: {
    fontSize: 18,
    marginVertical: 20,
  },
});

export default HomeScreen;