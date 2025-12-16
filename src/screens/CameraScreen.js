import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Text, ActivityIndicator, IconButton, useTheme } from 'react-native-paper';
import { analyzeImageWithGemini } from '../services/geminiService';
import { getCurrentLocation } from '../services/locationService';

export default function CameraScreen({ navigation }) {
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState('back');
    const [loading, setLoading] = useState(false);
    const cameraRef = useRef(null);
    const theme = useTheme();

    useEffect(() => {
        // Auto request permission on mount if not determined
        if (permission && !permission.granted && permission.canAskAgain) {
            requestPermission();
        }
    }, [permission]);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={{ textAlign: 'center', marginBottom: 20 }}>Kami butuh izin kamera bro!</Text>
                <TouchableOpacity onPress={requestPermission} style={{ padding: 10, backgroundColor: theme.colors.primary, borderRadius: 5 }}>
                    <Text style={{ color: 'white' }}>Izinkan Kamera</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const takePicture = async () => {
        if (cameraRef.current && !loading) {
            setLoading(true);
            try {
                // 1. Ambil Gambar
                const photo = await cameraRef.current.takePictureAsync({
                    quality: 0.5,
                    base64: true,
                    skipProcessing: true // Biar cepet
                });

                // 2. Ambil Lokasi (Parallel biar cepet)
                const locationPromise = getCurrentLocation();

                // 3. Analisis Gemini
                // Kita kirim base64 ke service
                const analysisPromise = analyzeImageWithGemini(photo.base64);

                const [location, analysisResult] = await Promise.all([locationPromise, analysisPromise]);

                // 4. Navigate ke Result Screen
                navigation.replace('Result', {
                    imageUri: photo.uri,
                    analysis: analysisResult,
                    location: location,
                    timestamp: new Date().toISOString()
                });

            } catch (error) {
                console.error("Error saat scan:", error);
                Alert.alert("Error", "Gagal melakukan scan atau analisis. Coba lagi ya.");
            } finally {
                setLoading(false);
            }
        }
    };

    const toggleCameraFacing = () => {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing={facing}
                ref={cameraRef}
            />

            <View style={styles.buttonContainer}>
                <IconButton
                    icon="camera-flip"
                    iconColor="white"
                    size={30}
                    onPress={toggleCameraFacing}
                    style={{ alignSelf: 'flex-end', margin: 20 }}
                />

                <View style={styles.shutterContainer}>
                    {loading ? (
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                    ) : (
                        <TouchableOpacity onPress={takePicture} style={styles.shutterBtn}>
                            <View style={styles.shutterBtnInner} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* Overlay loading with text if taking long */}
            {loading && (
                <View style={styles.loadingOverlay}>
                    <View style={styles.loadingBox}>
                        <ActivityIndicator size="large" color={theme.colors.primary} />
                        <Text style={{ marginTop: 10, fontWeight: 'bold' }}>Sedang Menganalisis...</Text>
                        <Text variant="bodySmall">AI lagi mikir, sabar ya...</Text>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'transparent',
        flexDirection: 'column',
        justifyContent: 'space-between',
        zIndex: 1,
    },
    shutterContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    shutterBtn: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: 'white'
    },
    shutterBtnInner: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'white',
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingBox: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center'
    }
});
