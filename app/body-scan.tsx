import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';

// Make sure this IP matches `ipconfig getifaddr en0`
const BACKEND_URL = 'http://10.0.0.121:8000';

type SlotProps = {
  label: string;
  imageUri: string | null;
  onPress: () => void;
};

function ScanSlot({ label, imageUri, onPress }: SlotProps) {
  return (
    <TouchableOpacity style={styles.slot} onPress={onPress}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.image} />
      ) : (
        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderLabel}>{label}</Text>
          <Text style={styles.placeholderHint}>Tap to upload</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function BodyScanScreen() {
  const router = useRouter();
  const [frontImageUri, setFrontImageUri] = useState<string | null>(null);
  const [sideImageUri, setSideImageUri] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const pickImage = async (type: 'front' | 'side') => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Please allow photo access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // warning is ok for now
      allowsEditing: true,
      aspect: [3, 5],
      quality: 0.7,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      if (type === 'front') setFrontImageUri(uri);
      else setSideImageUri(uri);
    }
  };

  const canContinue = !!frontImageUri && !!sideImageUri && !isUploading;

  const uploadScan = async () => {
    if (!frontImageUri || !sideImageUri) return;

    try {
      setIsUploading(true);

      const formData = new FormData();
      formData.append('front', {
        uri: frontImageUri,
        name: 'front.jpg',
        type: 'image/jpeg',
      } as any);
      formData.append('side', {
        uri: sideImageUri,
        name: 'side.jpg',
        type: 'image/jpeg',
      } as any);

      console.log('Uploading to:', `${BACKEND_URL}/api/body-scan`);

      const response = await fetch(`${BACKEND_URL}/api/body-scan`, {
        method: 'POST',
        // ❗ DO NOT set 'Content-Type' here, RN will add boundary automatically
        body: formData,
      });

      console.log('Response status:', response.status);

      const data = await response.json();
      console.log('Response JSON:', data);

      if (!response.ok) {
        throw new Error(data?.message || 'Upload failed');
      }

      // Navigate to results screen with analysis data from backend
      router.push({
        pathname: '/scan-result',
        params: {
          body_fat: String(data.body_fat),
          posture_score: String(data.posture_score),
          muscle_balance: data.muscle_balance,
          goal: data.goal,
        },
      });
    } catch (err: any) {
      console.log('Upload error:', err);
      Alert.alert('Error', err.message || 'Network request failed');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Body Scan</Text>
      <Text style={styles.subtitle}>Upload clear front and side full-body photos.</Text>

      <View style={styles.grid}>
        <ScanSlot
          label="Front View"
          imageUri={frontImageUri}
          onPress={() => pickImage('front')}
        />
        <ScanSlot
          label="Side View"
          imageUri={sideImageUri}
          onPress={() => pickImage('side')}
        />
      </View>

      <TouchableOpacity
        style={[styles.button, !canContinue && styles.buttonDisabled]}
        disabled={!canContinue}
        onPress={uploadScan}
      >
        {isUploading ? (
          <ActivityIndicator color="#022c22" />
        ) : (
          <Text style={styles.buttonText}>Continue</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#020617' },
  title: { fontSize: 28, fontWeight: '700', color: '#fff', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#9ca3af', marginBottom: 24 },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 12,
  },
  slot: {
    flex: 1,
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderBox: {
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#374151',
    borderRadius: 12,
    width: '100%',
    height: 180,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderLabel: { color: '#e5e7eb', fontWeight: '600', marginBottom: 4 },
  placeholderHint: { color: '#6b7280', fontSize: 12 },
  image: { width: '100%', height: 180, borderRadius: 12 },
  button: {
    backgroundColor: '#4ade80',
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  buttonDisabled: { opacity: 0.4 },
  buttonText: {
    color: '#022c22',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
});
