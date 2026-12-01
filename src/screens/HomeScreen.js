import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import BottomOnboardingCard from '../components/BottomOnboardingCard';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const handleNext = () => {
    navigation.navigate('Onboarding2');
  };

  const handleSkip = () => {
    navigation.replace('HomeMain'); // Hoặc trang login/trang chính của bạn
  };

  // Tự động chuyển trang sau 5 giây
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Onboarding2');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.topContainer}>
        <Image
          source={require('../../assets/images/page 2/phone.png')}
          style={styles.phoneImage}
          resizeMode="contain"
        />
      </View>

      <BottomOnboardingCard
        title={"Explore Upcoming and Nearby Events"}
        description={"In publishing and graphic design, Lorem is a placeholder text commonly"}
        onNext={handleNext}
        onSkip={handleSkip}
        activeStep={1}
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
    marginTop: '10%',
  },
  phoneImage: {
    width: width > 600 ? 350 : width * 0.7,
    height: '100%',
  },
});