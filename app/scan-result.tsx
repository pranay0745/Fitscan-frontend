import { useLocalSearchParams, useRouter } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type ScanResultParams = {
  body_fat?: string;
  posture_score?: string;
  muscle_balance?: string;
  goal?: string;
};

export default function ScanResult() {
  const router = useRouter();
  const params = useLocalSearchParams<ScanResultParams>();

  const bodyFat = params.body_fat ?? '--';
  const postureScore = params.posture_score ?? '--';
  const muscleBalance = params.muscle_balance ?? 'unknown';
  const goal = params.goal ?? 'not set';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Body Scan Results</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Body Fat %</Text>
        <Text style={styles.value}>{bodyFat}%</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Posture Score</Text>
        <Text style={styles.value}>{postureScore}/10</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Muscle Balance</Text>
        <Text style={styles.value}>{muscleBalance}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Suggested Goal</Text>
        <Text style={styles.goal}>{goal}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.replace('/')}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#020617' },
  title: { fontSize: 28, fontWeight: '700', color: 'white', marginBottom: 20 },

  card: {
    backgroundColor: '#0f172a',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
  },
  label: { color: '#9ca3af', fontSize: 14 },
  value: { color: '#fff', fontSize: 26, fontWeight: '700' },
  goal: { color: '#4ade80', fontSize: 26, fontWeight: '700' },

  button: {
    marginTop: 30,
    backgroundColor: '#4ade80',
    paddingVertical: 16,
    borderRadius: 999,
  },
  buttonText: {
    color: '#022c22',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
});
