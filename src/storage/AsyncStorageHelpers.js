import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@water_intake_data';

export const saveWaterIntake = async (amount) => {
    try {
        const currentData = await getWaterIntake();
        const newData = currentData ? [...currentData, amount] : [amount];
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (error) {
        console.error('Error saving water intake data', error);
    }
};

export const getWaterIntake = async () => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.error('Error retrieving water intake data', error);
        return null;
    }
};

export const deleteWaterIntake = async () => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Error deleting water intake data', error);
    }
};