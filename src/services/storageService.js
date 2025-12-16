import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = 'ECOSCAN_HISTORY_V1';

export const saveScanResult = async (scanData) => {
    // scanData format: { id, date, result, imageUri, location: { latitude, longitude } }
    try {
        const existingHistoryStr = await AsyncStorage.getItem(HISTORY_KEY);
        const existingHistory = existingHistoryStr ? JSON.parse(existingHistoryStr) : [];

        // Add new result to the BEGINNING of the list
        const newHistory = [scanData, ...existingHistory];

        await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
        return newHistory;
    } catch (error) {
        console.error("Error saving history:", error);
        throw error;
    }
};

export const getScanHistory = async () => {
    try {
        const historyStr = await AsyncStorage.getItem(HISTORY_KEY);
        return historyStr ? JSON.parse(historyStr) : [];
    } catch (error) {
        console.error("Error fetching history:", error);
        return [];
    }
};

export const clearHistory = async () => {
    try {
        await AsyncStorage.removeItem(HISTORY_KEY);
        return [];
    } catch (error) {
        console.error("Error clearing history:", error);
    }
};
