import React, {useEffect} from 'react';
import {View, Image, StyleSheet} from 'react-native';
import {AppIcon} from '../assest';

export default function SplashScreen({navigation}) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Main'), 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={AppIcon} style={styles.icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
  },
});
