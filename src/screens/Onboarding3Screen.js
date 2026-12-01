import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import BottomOnboardingCard from '../components/BottomOnboardingCard';

const { width } = Dimensions.get('window');

export default function Onboarding3Screen({ navigation }) {
  // Nhấn Next sẽ chuyển sang trang Đăng nhập (LoginScreen)
  const handleNext = () => {
    navigation.replace('SignIn');
  };
  
  const handleSkip = () => {
    navigation.replace('SignIn');
  };
  
  // Đảm bảo cả timer 5s cũng chuyển sang SignIn
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('SignIn');
    }, 5000);
  
    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <View style={styles.container}>
      {/* Phần trên chứa hình ảnh map.png */}
      <View style={styles.topContainer}>
        <Image
          source={require('../../assets/images/page 4/map.png')} // Đổi tên file ảnh nếu tên thực tế khác map.png
          style={styles.phoneImage}
          resizeMode="contain"
        />
      </View>

      {/* Component hộp thoại màu xanh dưới cùng */}
      <BottomOnboardingCard
        title={"To Look Up More Events or Activities Nearby By Map"}
        description={
          "In publishing and graphic design, Lorem is a placeholder text commonly"
        }
        onNext={handleNext}
        onSkip={handleSkip}
        activeStep={3} // Đánh dấu chấm thứ 3 sáng lên
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '-20%',
  },
  
  phoneImage: {
    width: width > 600 ? 550 : width * 1.1,
    height: 580,
  },
});