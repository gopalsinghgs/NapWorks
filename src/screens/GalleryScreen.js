import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {fetchGallery, subscribeToGallery} from '../services/databaseService';
import {TopLeftMenu} from '../assest';

const COLORS = {
  bg: '#FFFFFF',
  dark: '#1a2e44',
  white: '#ffffff',
  subtext: '#2a7a8c',
  inputBg: 'rgba(0,0,0,0.06)',
};

function formatDate(ts) {
  if (!ts) return '';
  return new Date(ts).toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
}

function GalleryItem({item}) {
  return (
    <View style={styles.itemCard}>
      <Image source={{uri: item.image_url}} style={styles.itemImage} resizeMode="cover" />
      <Text style={styles.itemName} numberOfLines={1}>{item.reference_name}</Text>
      <Text style={styles.itemDate}>{formatDate(item.created_at)}</Text>
    </View>
  );
}

export default function GalleryScreen() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGallery()
      .then(data => setItems(data))
      .catch(err => Alert.alert('Error', err.message))
      .finally(() => setLoading(false));

    // Realtime: only prepend the new item — no full reload
    const channel = subscribeToGallery(newItem => {
      setItems(prev => {
        if (prev.some(i => i.id === newItem.id)) return prev;
        return [newItem, ...prev];
      });
    });

    return () => channel.unsubscribe();
  }, []);

  const filtered = search.trim()
    ? items.filter(i =>
        i.reference_name.toLowerCase().includes(search.trim().toLowerCase()),
      )
    : items;

  const renderItem = useCallback(({item}) => <GalleryItem item={item} />, []);
  const keyExtractor = useCallback(item => item.id, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.menuIcon}>
          <Image source={TopLeftMenu} style={{width: 20, height: 20}} />
        </View>
        <Text style={styles.headerTitle}>Digital Curator</Text>
        <TouchableOpacity style={{marginRight: 16}}>
          <Text style={{fontSize: 20, color: COLORS.dark}}>🔍</Text>
        </TouchableOpacity>
        <View style={styles.avatar} />
      </View>

      <View style={styles.body}>
        {/* Hero */}
        <Text style={styles.collectionLabel}>COLLECTION 2024</Text>
        <Text style={styles.galleryTitle}>Your Gallery</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Search by reference name..."
          placeholderTextColor="rgba(0,0,0,0.35)"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {loading ? (
        <ActivityIndicator color={COLORS.white} size="large" style={{marginTop: 40}} />
      ) : filtered.length === 0 ? (
        <Text style={styles.emptyText}>
          {search ? 'No results found.' : 'No images yet. Upload your first masterpiece!'}
        </Text>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      )}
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
    backgroundColor: COLORS.bg,
  },
  menuIcon: {justifyContent: 'center', marginRight: 10},
  headerTitle: {flex: 1, fontSize: 18, fontWeight: '700', color: COLORS.dark},
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#b0a090',
    borderWidth: 2,
    borderColor: '#4a90d9',
  },
  body: {flex: 1, paddingHorizontal: 20},
  collectionLabel: {fontSize: 11, color: COLORS.subtext, letterSpacing: 1.5, fontWeight: '600', marginTop: 16},
  galleryTitle: {fontSize: 40, fontWeight: '800', color: COLORS.dark, marginTop: 4, marginBottom: 16, lineHeight: 48},
  searchInput: {
    backgroundColor: COLORS.inputBg,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: COLORS.dark,
    fontSize: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    marginBottom: 12,
  },
  grid: {paddingHorizontal: 12, paddingBottom: 20},
  row: {justifyContent: 'space-between', marginBottom: 16},
  itemCard: {width: '48%'},
  itemImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: '#2d5a8a',
  },
  itemName: {color: COLORS.dark, fontWeight: '700', fontSize: 13, marginTop: 6},
  itemDate: {color: '#666', fontSize: 11, marginTop: 2},
  emptyText: {
    color: COLORS.dark,
    textAlign: 'center',
    marginTop: 60,
    fontSize: 15,
    paddingHorizontal: 40,
  },
});
