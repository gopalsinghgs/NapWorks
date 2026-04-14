import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  StatusBar,
  Image,
} from 'react-native';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import { CameraImage, DropImage, GalleryImage, TopLeftMenu } from '../assest';

const COLORS = {
  bg: '#dce8f5',
  card: '#ffffff',
  cardOuter: '#c8d9ec',
  dark: '#1a2e44',
  blue: '#2d6a9f',
  subtext: '#6b8cae',
  optionBg: '#c8d9ec',
  iconBg: '#ddeeff',
  white: '#ffffff',
};

export default function UploadScreen({navigation}) {
  const handlePickImage = () => {
    launchImageLibrary(
      {mediaType: 'photo', quality: 0.9, selectionLimit: 1},
      response => {
        if (response.didCancel || response.errorCode) return;
        const asset = response.assets?.[0];
        if (asset) {
          navigation.navigate('Finalize', {imageUri: asset.uri, sourceType: 'gallery'});
        }
      },
    );
  };

  const handleOpenCamera = () => {
    launchCamera({mediaType: 'photo', quality: 0.9, saveToPhotos: false}, response => {
      if (response.didCancel || response.errorCode) {
        if (response.errorCode === 'camera_unavailable') {
          Alert.alert('Camera unavailable on this device');
        }
        return;
      }
      const asset = response.assets?.[0];
      if (asset) {
        navigation.navigate('Finalize', {imageUri: asset.uri, sourceType: 'camera'});
      }
    });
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
        <View style={styles.avatar} />
      </View>

      <View style={styles.body}>
        {/* Hero */}
        <Text style={styles.heroTitle}>
          Curate Your{'\n'}<Text style={styles.heroAccent}>Vision.</Text>
        </Text>
        <Text style={styles.heroSub}>
          Transform your digital captures into a high-end gallery exhibition. Start by uploading your latest masterpiece.
        </Text>

        {/* Drop Card */}
        <View style={styles.dropCardOuter}>
          <View style={styles.dropCard}>
            <View style={styles.iconCircle}>
               <Image source={DropImage} style={styles.uploadIcon} />
            </View>
          <Text style={styles.dropTitle}>Drop your media{"\n"}here</Text>
            <Text style={styles.dropSub}>Supports high-resolution RAW, JPEG, and TIFF formats up to 50MB.</Text>
            <TouchableOpacity style={styles.selectBtn} onPress={handlePickImage}>
              <Text style={styles.selectBtnText}>Select Files</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Option Rows */}
        <TouchableOpacity style={styles.optionRow} onPress={handleOpenCamera}>
          <View style={styles.optionIcon}>
            <Image source={CameraImage} style={styles.optionEmoji} />
          </View>
          <View>
            <Text style={styles.optionTitle}>Open Camera</Text>
            <Text style={styles.optionSub}>Capture in 4K resolution</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow} onPress={handlePickImage}>
          <View style={styles.optionIcon}>
            <Image source={GalleryImage} style={styles.optionEmoji} />
          </View>
          <View>
            <Text style={styles.optionTitle}>Browse Gallery</Text>
            <Text style={styles.optionSub}>Manage existing exhibitions</Text>
          </View>
        </TouchableOpacity>
      </View>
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
  menuIcon: {justifyContent: 'center', gap: 4, marginRight: 10},
  menuLine: {width: 20, height: 2, backgroundColor: COLORS.dark, borderRadius: 2},
  headerTitle: {flex: 1, fontSize: 18, fontWeight: '700', color: COLORS.dark},
  avatar: {width: 38, height: 38, borderRadius: 19, backgroundColor: '#b0a090'},

  body: {flex: 1, paddingHorizontal: 20, paddingTop: 16},
  heroTitle: {fontSize: 40, fontWeight: '800', color: COLORS.dark, lineHeight: 48},
  heroAccent: {color: COLORS.blue},
  heroSub: {color: COLORS.subtext, fontSize: 15, marginTop: 12, marginBottom: 28, lineHeight: 22},

  dropCardOuter: {
    backgroundColor: COLORS.cardOuter,
    borderRadius: 20,
    padding: 40,
    marginBottom: 16,
  },
  dropCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#b8cfe8',
    borderStyle: 'dashed',
    padding: 28,
    alignItems: 'center',
  },

  uploadIcon: {width: 66, height: 66, resizeMode:'contain'},
  dropTitle: {fontSize: 20, fontWeight: '700', color: COLORS.dark, marginBottom: 8, textAlign: 'center'},
  dropSub: {fontSize: 13, color: COLORS.subtext, textAlign: 'center', marginBottom: 20, lineHeight: 19},
  selectBtn: {
    backgroundColor: COLORS.blue,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  selectBtnText: {color: COLORS.white, fontWeight: '700', fontSize: 16},

  optionRow: {
    backgroundColor: COLORS.optionBg,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  optionEmoji: {width: 32, height: 22},
  optionTitle: {color: COLORS.dark, fontWeight: '700', fontSize: 15},
  optionSub: {color: COLORS.subtext, fontSize: 12, marginTop: 2},

  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderTopWidth: 1,
    borderTopColor: '#e0e8f0',
  },
  tabItem: {flex: 1, alignItems: 'center'},
  tabIconActive: {fontSize: 22, color: COLORS.dark},
  tabLabelActive: {fontSize: 11, color: COLORS.dark, fontWeight: '700', marginTop: 2},
  tabIcon: {fontSize: 22, color: COLORS.subtext},
  tabLabel: {fontSize: 11, color: COLORS.subtext, marginTop: 2},
});
