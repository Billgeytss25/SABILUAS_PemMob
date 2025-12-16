import React, { useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image } from 'react-native';
import { Text, Button, Card, Divider, Chip, useTheme } from 'react-native-paper';
import { saveScanResult } from '../services/storageService';

export default function ResultScreen({ route, navigation }) {
    const { imageUri, analysis, location, timestamp } = route.params;
    const theme = useTheme();

    useEffect(() => {
        // Auto save result when screen is loaded
        const saveData = async () => {
            const dataToSave = {
                id: Date.now().toString(), // simple unique id
                imageUri,
                result: analysis,
                location,
                date: timestamp
            };
            await saveScanResult(dataToSave);
            console.log("Result saved automatically!");
        };
        saveData();
    }, []);

    const getCategoryColor = (cat) => {
        const c = cat ? cat.toLowerCase() : '';
        if (c.includes('organik')) return '#4CAF50';
        if (c.includes('plastik')) return '#FF9800';
        if (c.includes('kertas')) return '#2196F3';
        if (c.includes('logam')) return '#607D8B';
        if (c.includes('kaca')) return '#00BCD4';
        return '#9E9E9E';
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />

                <Card style={styles.card}>
                    <Card.Content>
                        <View style={styles.headerRow}>
                            <Text variant="titleLarge" style={{ fontWeight: 'bold' }}>Hasil Identifikasi</Text>
                            <Chip
                                icon="check-circle"
                                style={{ backgroundColor: getCategoryColor(analysis.kategori) }}
                                textStyle={{ color: 'white' }}
                            >
                                {analysis.kategori}
                            </Chip>
                        </View>

                        <Divider style={{ marginVertical: 10 }} />

                        <Text variant="titleMedium" style={{ fontWeight: 'bold', color: theme.colors.primary }}>
                            {analysis.nama_benda}
                        </Text>

                        <View style={styles.infoRow}>
                            <Text variant="bodyMedium" style={styles.label}>Estimasi Harga per Kg:</Text>
                            <Text variant="bodyLarge" style={{ fontWeight: 'bold' }}>
                                Rp {analysis.harga_estinasi_per_kg ? analysis.harga_estinasi_per_kg.toLocaleString('id-ID') : '0'}
                            </Text>
                        </View>

                        <View style={styles.infoBox}>
                            <Text variant="labelLarge" style={{ marginBottom: 5, color: theme.colors.tertiary }}>Saran Pengolahan:</Text>
                            <Text variant="bodyMedium">{analysis.saran_pengolahan}</Text>
                        </View>

                        <View style={[styles.infoBox, { marginTop: 10 }]}>
                            <Text variant="bodySmall" style={{ color: 'gray' }}>Confidence Level: {analysis.confidence}%</Text>
                            {location && (
                                <Text variant="bodySmall" style={{ color: 'gray' }}>
                                    Lokasi: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                                </Text>
                            )}
                        </View>

                    </Card.Content>
                </Card>

                <Button
                    mode="contained"
                    onPress={() => navigation.navigate('Home')}
                    style={{ marginTop: 20 }}
                >
                    Kembali ke Home
                </Button>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 40,
    },
    image: {
        width: '100%',
        height: 250,
        borderRadius: 15,
        marginBottom: 20,
    },
    card: {
        borderRadius: 15,
        backgroundColor: 'white',
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 5
    },
    infoRow: {
        marginVertical: 10,
    },
    label: {
        color: '#666',
    },
    infoBox: {
        backgroundColor: '#F5F5F5',
        padding: 10,
        borderRadius: 8,
        marginTop: 5
    }
});
