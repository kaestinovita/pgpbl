import { useRouter } from 'expo-router';
import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  SectionList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, remove } from 'firebase/database';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

export default function LokasiScreen() {
  // Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCmzVT47V9C-Aiu3kawYrLAMBLHLIgsnyg",
    authDomain: "reactnative-2025-6fced.firebaseapp.com",
    databaseURL: "https://reactnative-2025-6fced-default-rtdb.firebaseio.com",
    projectId: "reactnative-2025-6fced",
    storageBucket: "reactnative-2025-6fced.firebasestorage.app",
    messagingSenderId: "951504180513",
    appId: "1:951504180513:web:4fade7e3e831c7efa29a60",
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getDatabase(app);

  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Open Google Maps with coordinates
  const handlePress = (coordinates) => {
    const [latitude, longitude] = coordinates.split(',').map((item) => item.trim());
    const url = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    Linking.openURL(url);
  };

  // Delete location
  const handleDelete = (id) => {
    Alert.alert(
      "Hapus Lokasi",
      "Apakah Anda yakin ingin menghapus lokasi ini?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: () => {
            const pointRef = ref(db, `points/${id}`);
            remove(pointRef);
          },
        },
      ]
    );
  };

  // Fetch from Firebase
  useEffect(() => {
    const pointsRef = ref(db, 'points/');

    const unsubscribe = onValue(
      pointsRef,
      (snapshot) => {
        const data = snapshot.val();

        if (data) {
          const pointsArray = Object.keys(data).map((key) => ({
            id: key,
            ...data[key],
          }));

          setSections([
            {
              title: 'Lokasi Tersimpan',
              data: pointsArray,
            },
          ]);
        } else {
          setSections([]);
        }

        setLoading(false);
      },
      (error) => {
        console.error(error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Pull to refresh (UI only)
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  // Loading screen
  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }
  // get route from useRouter
  const router = useRouter();
  // Navigate to form edit screen
  const handleEdit = (item) => {
    router.push({
      pathname: "/formeditlocation",
      params: {
        id: item.id,
        name: item.name,
        coordinates: item.coordinates,
        accuration: item.accuration || ''
      }
    });
  };


  return (
    <View style={styles.container}>
      {sections.length > 0 ? (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View>
              <TouchableOpacity onPress={() => handlePress(item.coordinates)}>
                <View style={styles.item}>
                  <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                  <ThemedText>{item.coordinates}</ThemedText>
                </View>
              </TouchableOpacity>

              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => handleEdit(item)}
                  style={styles.actionButton}>
                  <FontAwesome5 name="pencil-alt" size={24} color="orange" />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => handleDelete(item.id)}
                  style={styles.actionButton}
                >
                  <FontAwesome5 name="trash" size={24} color="red" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          renderSectionHeader={({ section: { title } }) => (
            <ThemedText style={styles.header}>{title}</ThemedText>
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      ) : (
        <ThemedView style={styles.container}>
          <ThemedText>Tidak ada data lokasi tersimpan.</ThemedText>
        </ThemedView>
      )}
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    backgroundColor: '#a7dcff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    backgroundColor: '#000',
    color: '#fff',
    padding: 16,
  },
  actionRow: {
    flexDirection: 'row',
    marginLeft: 16,
    marginBottom: 10,
  },
  actionButton: {
    padding: 5,
    marginRight: 10,
  },
});
