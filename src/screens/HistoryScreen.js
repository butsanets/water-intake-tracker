import React, { useContext } from 'react';
import { View, Text, FlatList } from 'react-native';
import { WaterIntakeContext } from '../context/WaterIntakeContext';
import { formatDate } from '../utils/dateHelpers';

const HistoryScreen = () => {
  const { waterIntakeHistory } = useContext(WaterIntakeContext);

  const renderItem = ({ item }) => (
    <View>
      <Text>{formatDate(item.date)}: {item.amount} liters</Text>
    </View>
  );

  return (
    <View>
      <Text>Water Intake History</Text>
      <FlatList
        data={waterIntakeHistory}
        renderItem={renderItem}
        keyExtractor={(item) => item.date.toString()}
      />
    </View>
  );
};

export default HistoryScreen;