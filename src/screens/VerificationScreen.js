import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';

export default function VerificationScreen({ route, navigation }) {
  // Lấy email từ SignInScreen truyền qua
  const { email } = route.params || {};

  // State lưu 4 chữ số OTP
  const [otp, setOtp] = useState(['', '', '', '']);
  // State đếm ngược (30 giây)
  const [timer, setTimer] = useState(30);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  // Ref tham chiếu tới 4 ô TextInput để tự động focus
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Xử lý bộ đếm ngược 30s
  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      setIsResendDisabled(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  // Xử lý khi nhập từng ô OTP
  const handleChangeText = (text, index) => {
    // Chỉ nhận ký tự số
    const cleanedText = text.replace(/[^0-9]/g, '');
    const newOtp = [...otp];

    if (cleanedText) {
      // Nếu dán hoặc nhập nhiều số cùng lúc
      if (cleanedText.length > 1) {
        const digits = cleanedText.split('').slice(0, 4);
        for (let i = 0; i < digits.length; i++) {
          newOtp[i] = digits[i];
        }
        setOtp(newOtp);
        inputRefs[Math.min(digits.length, 3)].current?.focus();
        return;
      }

      newOtp[index] = cleanedText;
      setOtp(newOtp);

      // Tự động nhảy sang ô tiếp theo
      if (index < 3) {
        inputRefs[index + 1].current?.focus();
      }
    } else {
      // Khi xóa số
      newOtp[index] = '';
      setOtp(newOtp);
    }
  };

  // Xử lý phím Backspace (xóa lùi)
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  // Nút Resend Code
  const handleResend = () => {
    if (isResendDisabled) return;
    setTimer(30);
    setIsResendDisabled(true);
    setOtp(['', '', '', '']);
    inputRefs[0].current?.focus();
    Alert.alert('Notification', 'A new verification code has been sent!');
  };

 // Nút CONTINUE -> Kiểm tra đủ 4 số rồi chuyển sang ResetPassword
 // Nút CONTINUE -> Điều hướng trực tiếp sang màn hình SignIn
const handleContinue = () => {
    const code = otp.join('');
    if (code.length < 4) {
      Alert.alert('Error', 'Please enter the full 4-digit verification code.');
      return;
    }
    
    // Chuyển hướng về màn hình SignIn
    navigation.navigate('SignIn');
  };

  // Format giây hiển thị 0:30, 0:09,...
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Nút Back quay lại */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#120D26" />
        </TouchableOpacity>

        {/* Tiêu đề */}
        <Text style={styles.screenTitle}>Verification</Text>
        
        <Text style={styles.subTitle}>
          We’ve send you the verification code on{' '}
          <Text style={styles.emailText}>{email || 'your email'}</Text>
        </Text>

        {/* 4 Ô nhập mã OTP */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputRefs[index]}
              style={[
                styles.otpBox,
                otp[index] ? styles.otpBoxFilled : null,
                inputRefs[index].current?.isFocused() ? styles.otpBoxFocused : null,
              ]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={(text) => handleChangeText(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              placeholder="-"
              placeholderTextColor="#C4C4C4"
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Nút CONTINUE */}
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueBtnText}>CONTINUE</Text>
          <View style={styles.arrowCircle}>
            <Feather name="arrow-right" size={16} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        {/* Đếm ngược & Nút gửi lại mã */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Re-send code in </Text>
          <TouchableOpacity onPress={handleResend} disabled={isResendDisabled}>
            <Text style={[styles.timerText, !isResendDisabled && styles.resendActiveText]}>
              {isResendDisabled ? formatTime(timer) : 'Re-send'}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 20,
  },
  backButton: {
    marginBottom: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#120D26',
    marginBottom: 12,
  },
  subTitle: {
    fontSize: 14,
    color: '#747688',
    lineHeight: 22,
    marginBottom: 30,
  },
  emailText: {
    color: '#120D26',
    fontWeight: '600',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 35,
  },
  otpBox: {
    width: 55,
    height: 58,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    color: '#120D26',
    backgroundColor: '#FFFFFF',
  },
  otpBoxFilled: {
    borderColor: '#5669FF',
  },
  otpBoxFocused: {
    borderColor: '#5669FF',
    backgroundColor: '#F8F9FF',
  },
  continueButton: {
    backgroundColor: '#5669FF',
    borderRadius: 15,
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    elevation: 4,
    ...(Platform.OS === 'web'
      ? { boxShadow: '0px 4px 10px rgba(86, 105, 255, 0.3)' }
      : {
          shadowColor: '#5669FF',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 10,
        }),
  },
  continueBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  arrowCircle: {
    position: 'absolute',
    right: 15,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#3D56F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
  },
  resendText: {
    fontSize: 14,
    color: '#120D26',
  },
  timerText: {
    fontSize: 14,
    color: '#5669FF',
    fontWeight: '500',
  },
  resendActiveText: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});