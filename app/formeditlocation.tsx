import * as Location from 'expo-location';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set } from "firebase/database";
import React, { useEffect, useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


const App = () => {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { id: rawId, name: rawName, coordinates: rawCoords, accuration: rawAccuration } = params;

    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    const initialName = Array.isArray(rawName) ? rawName[0] : rawName;
    const initialCoordinates = Array.isArray(rawCoords) ? rawCoords[0] : rawCoords;
    const initialAccuration = Array.isArray(rawAccuration) ? rawAccuration[0] : rawAccuration;

    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [accuration, setAccuration] = useState('');

    useEffect(() => {
        if (initialName) setName(initialName);
        if (initialCoordinates) setLocation(initialCoordinates);
        if (initialAccuration) setAccuration(initialAccuration);
    }, [initialName, initialCoordinates, initialAccuration]);


    // Get current location
    const getCoordinates = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission to access location was denied');
            return;
        }


        let location = await Location.getCurrentPositionAsync({});
        const coords = location.coords.latitude + ',' + location.coords.longitude;
        setLocation(coords);


        const accuracy = location.coords.accuracy;
        setAccuration(accuracy + ' m');
    };

    // Your web app's Firebase configuration
    const firebaseConfig = {
        apiKey: "AIzaSyCmzVT47V9C-Aiu3kawYrLAMBLHLIgsnyg",
        authDomain: "reactnative-2025-6fced.firebaseapp.com",
        databaseURL: "https://reactnative-2025-6fced-default-rtdb.firebaseio.com",
        projectId: "reactnative-2025-6fced",
        storageBucket: "reactnative-2025-6fced.firebasestorage.app",
        messagingSenderId: "951504180513",
        appId: "1:951504180513:web:4fade7e3e831c7efa29a60"
    };

    // Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const db = getDatabase(app);

    const handleSave = () => {
        if (!id) {
            Alert.alert("Error", "No ID found to update.");
            return;
        }
        const locationRef = ref(db, 'points/' + id);
        set(locationRef, {
            name: name,
            coordinates: location,
            accuration: accuration,
        }).then(() => {
            Alert.alert("Success", "Data updated successfully.", [
                { text: 'OK', onPress: () => router.back() }
            ]);
        }).catch((e) => {
            console.error("Error updating document: ", e);
            Alert.alert("Error", "Failed to update data.");
        });
    };

    return (
        <SafeAreaProvider style={{ backgroundColor: 'white' }}>
            <SafeAreaView>
                <Stack.Screen options={{ title: 'Form Edit Location' }} />
                <Text style={styles.inputTitle}>Nama</Text>
                <TextInput
                    style={styles.input}
                    placeholder='Isikan nama objek'
                    value={name}
                    onChangeText={setName}
                />
                <Text style={styles.inputTitle}>Koordinat</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Isikan koordinat (contoh: -6.200000,106.816666)"
                    value={location}
                    onChangeText={setLocation}
                />
                <Text style={styles.inputTitle}>Accuration</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Isikan accuration (contoh: 5 meter)"
                    value={accuration}
                    onChangeText={setAccuration}
                />
                <View style={styles.button}>
                    <Button
                        title="Get Current Location"
                        onPress={getCoordinates}
                    />
                </View>
                <View style={styles.button}>
                    <Button
                        title="Save"
                        onPress={handleSave}
                    />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    );
};


const styles = StyleSheet.create({
    input: {
        height: 40,
        margin: 12,
        borderWidth: 1,
        padding: 10,
        borderRadius: 5,
    },
    inputTitle: {
        marginLeft: 12,
        marginTop: 12,
        fontSize: 16,
        fontWeight: '600',
    },
    button: {
        margin: 12,
    }
});


export default App;
