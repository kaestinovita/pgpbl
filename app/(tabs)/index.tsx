import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#d1630adc', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/gemas.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.title}>Selamat Datang!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Nama</ThemedText>
        <ThemedText>
          Kaesti Novita Ramadhanti
        </ThemedText>
      </ThemedView>
        <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">NIM</ThemedText>
        <ThemedText>
         23/522289/SV/23651
        </ThemedText>
      </ThemedView>
        <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Kelas</ThemedText>
        <ThemedText>
          PGPB Lanjut B
        </ThemedText>
      </ThemedView>
        <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Mata Kuliah </ThemedText>
        <ThemedText>
          Praktikum Pemrograman Geospasial Bergerak Lanjut
        </ThemedText>
      </ThemedView>
        <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Aplikasi</ThemedText>
        <ThemedText>
          Aplikasi ini dijalankan pada platform <ThemedText type="defaultSemiBold">
            {Platform.select({ ios: 'iOS', android: 'Android', web: 'Web' })}</ThemedText> menggunakan React Native dan Expo
        </ThemedText>
      </ThemedView>
      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
  height: 180,
  width: 200,
  position: 'absolute',
  top: '50%', // posisi vertikal tengah
  left: '50%', // posisi horizontal tengah
  transform: [{ translateX: -100 }, { translateY: -100 }], // menggeser setengah ukuran logo agar benar-benar di tengah
},
  title:{
    color:"#9b1212ff",
    fontWeight:"bold",
    fontSize:30,
  }
});
