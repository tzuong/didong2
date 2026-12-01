import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    // Chuyển sang trang Home sau 3 giây
    const timer = setTimeout(() => {
      if (navigation) {
        navigation.replace('Home');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* Logo EventHub ở giữa */}
      <Image
        source={require('../../assets/images/page 1/eventHub-logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* 1. Ảnh bên trái - Phía dưới */}
      <Image
        source={require('../../assets/images/page 1/left.png')}
        style={styles.bottomLeftImage}
        resizeMode="stretch"
      />

      {/* 2. Ảnh bên phải - Trên cùng */}
      <Image
        source={require('../../assets/images/page 1/right.png')}
        style={styles.topRightImage}
        resizeMode="stretch"
      />

      {/* 3. Các ảnh hiệu ứng ở góc dưới bên phải */}
      <Image
        source={require('../../assets/images/page 1/right/1.png')}
        style={[styles.bottomRightImage, { zIndex: 1 }]}
        resizeMode="stretch"
      />
      <Image
        source={require('../../assets/images/page 1/right/2.png')}
        style={[styles.bottomRightImage, { zIndex: 2 }]}
        resizeMode="stretch"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',    // Căn giữa ngang (cho logo)
    justifyContent: 'center', // Căn giữa dọc (cho logo)
    height: '100vh',         // Đảm bảo phủ kín trình duyệt
    position: 'relative',    // Cho phép các phần tử con dùng absolute
    overflow: 'hidden',      // Cắt bỏ phần thừa tràn màn hình
  },
  logo: {
    width: width > 600 ? 320 : width * 0.7,
    height: 120,
    zIndex: 10, // Giữ logo luôn nằm trên cùng
  },

  // Style cho ảnh góc dưới bên trái
  bottomLeftImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: width > 600 ? 250 : '50%',
    height: width > 600 ? 350 : '45%',
    zIndex: 1,
  },

  // Style cho ảnh góc trên bên phải
  topRightImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: width > 600 ? 250 : '50%',
    height: width > 600 ? 350 : '45%',
    zIndex: 1,
  },

  // Style cho các ảnh góc dưới bên phải
  bottomRightImage: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: width > 600 ? 250 : '50%',
    height: width > 600 ? 350 : '45%',
  },
});