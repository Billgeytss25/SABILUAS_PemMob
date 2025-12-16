import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text, Card, SegmentedButtons, useTheme, IconButton } from 'react-native-paper';
import MapView, { Marker } from 'react-native-maps';
import { getScanHistory, clearHistory } from '../services/storageService';

export default function HistoryScreen({ navigation }) {
    const [history, setHistory] = useState([]);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
    const theme = useTheme();

    // Load history every time screen is focused
    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadHistory();
        });
        return unsubscribe;
    }, [navigation]);

    const loadHistory = async () => {
        const data = await getScanHistory();
        setHistory(data);
    };

    const handleClear = async () => {
        await clearHistory();
        loadHistory();
    };

    const renderItem = ({ item }) => (
        <Card style={styles.card} mode="elevated">
            <Card.Title
                title={item.result.nama_benda}
                subtitle={new Date(item.date).toLocaleString()}
                left={(props) => <IconButton {...props} icon="recycle" iconColor={theme.colors.primary} />}
            />
            <Card.Content>
                <Text variant="bodyMedium">Kategori: <Text style={{ fontWeight: 'bold' }}>{item.result.kategori}</Text></Text>
                <Text variant="bodySmall">Est. Harga: Rp {item.result.harga_estinasi_per_kg}</Text>
            </Card.Content>
        </Card>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <SegmentedButtons
                    value={viewMode}
                    onValueChange={setViewMode}
                    buttons={[
                        { value: 'list', label: 'Daftar', icon: 'format-list-bulleted' },
                        { value: 'map', label: 'Peta', icon: 'map' },
                    ]}
                    style={{ flex: 1, marginRight: 10 }}
                />
                <IconButton icon="delete-sweep" mode="contained" containerColor={theme.colors.error} iconColor="white" onPress={handleClear} />
            </View>

            {viewMode === 'list' ? (
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text>Belum ada riwayat scan.</Text>
                        </View>
                    }
                />
            ) : (
                <View style={styles.mapContainer}>
                    {/* Default region to Indonesia or first item location */}
                    <MapView
                        style={styles.map}
                        initialRegion={{
                            latitude: -6.200000,
                            longitude: 106.816666,
                            latitudeDelta: 10,
                            longitudeDelta: 10,
                        }}
                    >
                        {history.map((item) => {
                            if (item.location && item.location.latitude) {
                                return (
                                    <Marker
                                        key={item.id}
                                        coordinate={{
                                            latitude: item.location.latitude,
                                            longitude: item.location.longitude
                                        }}
                                        title={item.result.nama_benda}
                                        description={item.result.kategori}
                                    />
                                )
                            }
                            return null;
                        })}
                    </MapView>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white'
    },
    listContent: {
        padding: 10,
    },
    card: {
        marginBottom: 10,
        backgroundColor: 'white'
    },
    mapContainer: {
        flex: 1,
    },
    map: {
        ...StyleSheet.absoluteFillObject,
    },
    emptyContainer: {
        padding: 50,
        alignItems: 'center'
    }
});
