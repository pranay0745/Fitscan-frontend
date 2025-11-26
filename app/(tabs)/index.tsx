import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>FitScan.AI</Text>
      <Text style={styles.subtitle}>
        Scan your body, set your goal, and track progress with AI.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How it works</Text>
        <Text style={styles.cardText}>1. Upload front & side photos.</Text>
        <Text style={styles.cardText}>2. Get your physique baseline.</Text>
        <Text style={styles.cardText}>3. Follow your daily AI plan.</Text>
      </View>

      <Link href="/body-scan" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Start body scan</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#020617' },
  title: { fontSize: 32, fontWeight: '700', color: '#fff', marginBottom: 12 },
  subtitle: { fontSize: 16, color: '#9ca3af', marginBottom: 24 },
  card: {
    backgroundColor: '#0f172a',
    padding: 16,
    borderRadius: 16,
    marginBottom: 32,
  },
  cardTitle: { color: '#93c5fd', fontWeight: '600', marginBottom: 8, fontSize: 16 },
  cardText: { color: '#e5e7eb', marginBottom: 4 },
  button: {
    backgroundColor: '#4ade80',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  buttonText: { color: '#022c22', fontWeight: '700', fontSize: 16 },
});
