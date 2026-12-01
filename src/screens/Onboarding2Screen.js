import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import BottomOnboardingCard from '../components/BottomOnboardingCard';

const { width } = Dimensions.get('window');

export default function Onboarding2Screen({ navigation }) {
    const handleNext = () => {
      navigation.navigate('Onboarding3'); // Chuyển sang trang 4
    };
    const handleSkip = () => {
        navigation.replace('SignIn');
      };


  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Onboarding3');
    }, 5000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>

      <View style={styles.topContainer}>
        <Image
          source={require('../../assets/images/page 3/calendar.png')}
          style={styles.phoneImage}
          resizeMode="contain"
        />
      </View>

      <BottomOnboardingCard
        title={"Web Have Modern Events Calendar Feature"}
        description={
          "In publishing and graphic design, Lorem is a placeholder text commonly"
        }
        onNext={handleNext}
        onSkip={handleSkip}
        activeStep={2}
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
