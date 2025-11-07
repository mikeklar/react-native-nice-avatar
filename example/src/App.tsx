import * as React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import Avatar, { genConfig } from '../../src/index';

export default function App() {
  const [config1, config2, config3, config4] = React.useMemo(() => {
    return [genConfig(), genConfig(), genConfig(), genConfig()];
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>React Native Nice Avatar</Text>
      <Text style={{color: 'black', padding: 10}}>Test: Avatar component library is loading!</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Size Test: 50px, 120px, 150px, 150px</Text>
        <View style={styles.avatarRow}>
          <Avatar size={50} {...config1} />
          <Avatar size={120} {...config2} />
          <Avatar size={150} {...config3} />
          <Avatar size={150} {...config4} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Custom Configuration</Text>
        <View style={styles.avatarRow}>
          <Avatar
            size={100}
            headStyle="head01"
            hairStyle="style01"
            hairColor="#FF6B6B"
            eyeStyle="normal"
            mouthStyle="normalSmile1"
            outfitStyle="style01"
            accentColor="#FFD700"
            accessoryStyle="none"
            skinTone="#F7D7C4"
          />
        </View>
        <Text style={styles.configText}>
          head01, style01 hair, red hairColor, normal eyes, smile, outfit style01, gold accent
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>6 Random Variants</Text>
        <View style={styles.avatarRow}>
          {[...Array(6)].map((_, i) => (
            <Avatar key={i} size={80} {...genConfig()} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  section: {
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 15,
    color: '#666',
  },
  avatarRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  configText: {
    fontSize: 12,
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
