import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text, Surface, useTheme } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
    const theme = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
            <View style={styles.content}>
                <Surface style={styles.headerSurface} elevation={4}>
                    <MaterialCommunityIcons name="leaf-circle" size={80} color={theme.colors.primary} />
                    <Text variant="displayMedium" style={{ color: theme.colors.primary, fontWeight: 'bold', marginTop: 10 }}>
                        EcoScan AI
                    </Text>
                    <Text variant="bodyLarge" style={{ color: theme.colors.secondary, textAlign: 'center', marginTop: 5 }}>
                        Identifikasi Sampah & Jaga Lingkungan
                    </Text>
                </Surface>

                <View style={styles.buttonContainer}>
                    <Button
                        mode="contained"
                        icon="camera"
                        onPress={() => navigation.navigate('Camera')}
                        contentStyle={{ height: 60 }}
                        style={styles.button}
                        labelStyle={{ fontSize: 18 }}
                    >
                        Mulai Scan
                    </Button>

                    <Button
                        mode="contained-tonal"
                        icon="history"
                        onPress={() => navigation.navigate('History')}
                        contentStyle={{ height: 60 }}
                        style={styles.button}
                        labelStyle={{ fontSize: 18 }}
                    >
                        Riwayat
                    </Button>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerSurface: {
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        width: '100%',
        marginBottom: 40,
        backgroundColor: 'white'
    },
    buttonContainer: {
        width: '100%',
        gap: 15,
    },
    button: {
        borderRadius: 15,
    }
});
