import React from 'react';
import {StyleSheet, Text, View, SectionList, StatusBar} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const DATA = [
  {
    title: 'Kelas A',
    data: ['Adam', 'Belaw', 'Celia', 'Charlie', 'David', 'Ethan', 'Frank', 'Grace', 'Henry'],
  },
  {
    title: 'Kelas B',
    data: ['Novita', 'Olivia', 'Pam', 'Quincy', 'Rachel', 'Sophia', 'Tracy', 'Uma'],
  },
  {
    title: 'Asisten',
    data: ['Syaiful', 'Rini', 'Veronika', 'Hayyu'],
  },
];

const App = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container} edges={['top']}>
      <SectionList
        sections={DATA}
        keyExtractor={(item, index) => item + index}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.title}>
                <MaterialIcons name="person" size={16} color="#ebc868ff" />
                { item}
                </Text>
          </View>
        )}
        renderSectionHeader={({section: {title}}) => (
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    marginHorizontal: 20,
    marginVertical: 20,
  },
  item: {
    backgroundColor: '#e28f31ff',
    padding: 8,
    marginVertical: 5,
    borderRadius: 10,
  },
  header: {
    fontSize: 30,
    backgroundColor: '#945007ff',
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
  },
});

export default App;