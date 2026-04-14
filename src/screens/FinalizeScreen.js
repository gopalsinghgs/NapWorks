import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
  StatusBar,
} from 'react-native';
import {uploadToStorage} from '../services/storageService';
import {saveGalleryItem} from '../services/databaseService';
import {TopLeftMenu} from '../assest';

const COLORS = {
  bg: '#dce8f5',
  dark: '#1a2e44',
  blue: '#2d6a9f',
  subtext: '#515c66',
  border: '#d0dce8',
  inputBg: '#f0f4f8',
  white: '#ffffff',
};

export default function FinalizeScreen({route, navigation}) {
  const {imageUri, sourceType} = route.params;
  const [referenceName, setReferenceName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!referenceName.trim()) {
      Alert.alert('Validation', 'Please enter a reference name.');
      return;
    }
    setLoading(true);
    try {
      const imageUrl = await uploadToStorage(imageUri);
      await saveGalleryItem({referenceName: referenceName.trim(), imageUrl, sourceType});
      Alert.alert('Success', 'Image uploaded to gallery!', [
        {text: 'OK', onPress: () => navigation.navigate('Gallery')},
      ]);
    } catch (err) {
      Alert.alert('Upload Failed', err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.menuIcon}>
          <Image source={TopLeftMenu} style={{width: 20, height: 20}} />
        </View>
        <Text style={styles.headerTitle}>Digital Curator</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.content}>
        {/* Hero */}
        <Text style={styles.heroTitle}>
          Finalize  <Text style={styles.heroAccent}>Capture.</Text>
        </Text>
        <Text style={styles.heroSub}>Add a reference name to organize your {"\n"}collection.</Text>

        <Image source={{uri: imageUri}} style={styles.preview} resizeMode="cover" />

        <Text style={styles.label}>REFERENCE NAME</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Blue Macaw Discovery"
          placeholderTextColor="#aab8c8"
          value={referenceName}
          onChangeText={setReferenceName}
          editable={!loading}
        />

        <TouchableOpacity
          style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
          onPress={handleSubmit}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitBtnText}>Submit to Gallery →</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()} disabled={loading}>
          <Text style={styles.discardText}>Discard and retake</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.bg},
  header: {
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIcon: {justifyContent: 'center', marginRight: 10},
  headerTitle: {flex: 1, fontSize: 18, fontWeight: '700', color: COLORS.dark},
  avatar: {width: 38, height: 38, borderRadius: 19, backgroundColor: '#b0a090'},
  body: {flex: 1, paddingHorizontal: 20},
  content: {paddingTop: 16, paddingBottom: 40},
  heroTitle: {fontSize: 40, fontWeight: '800', color: COLORS.dark, lineHeight: 48, marginBottom: 12},
  heroAccent: {color: COLORS.dark,},
  heroSub: {fontSize: 15, color: COLORS.subtext, marginBottom: 24, lineHeight: 22},
  preview: {width: '100%', height: 260, backgroundColor: '#000', borderRadius: 12, marginBottom: 24},
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.subtext,
    letterSpacing: 1,
    marginBottom: 8,
  },
  input: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: COLORS.dark,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: COLORS.blue,
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  submitBtnDisabled: {opacity: 0.6},
  submitBtnText: {color: '#fff', fontWeight: '700', fontSize: 16},
  discardText: {textAlign: 'center', color: COLORS.subtext, fontSize:20, paddingVertical: 8},
});
