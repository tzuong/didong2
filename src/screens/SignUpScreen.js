import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  Platform,
} from 'react-native';
// Import các icon chuẩn UI
import { Feather, Ionicons } from '@expo/vector-icons';

export default function SignUpScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Xử lý khi nhấn nút SIGN UP -> Chuyển về trang Sign In
  const handleSignUp = () => {
    navigation.navigate('SignIn');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Nút Back quay lại màn hình trước */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#120D26" />
        </TouchableOpacity>

        {/* Tiêu đề Trang */}
        <Text style={styles.screenTitle}>Sign up</Text>

        {/* Ô nhập Full Name */}
        <View style={styles.inputContainer}>
          <Feather name="user" size={20} color="#807A7A" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Full name"
            placeholderTextColor="#999"
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        {/* Ô nhập Email */}
        <View style={styles.inputContainer}>
          <Feather name="mail" size={20} color="#807A7A" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="abc@email.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Ô nhập Mật khẩu */}
        <View style={styles.inputContainer}>
          <Feather name="lock" size={20} color="#807A7A" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Your password"
            placeholderTextColor="#999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Feather
              name={showPassword ? 'eye' : 'eye-off'}
              size={18}
              color="#807A7A"
            />
          </TouchableOpacity>
        </View>

        {/* Ô nhập Xác nhận Mật khẩu */}
        <View style={styles.inputContainer}>
          <Feather name="lock" size={20} color="#807A7A" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Confirm password"
            placeholderTextColor="#999"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
            <Feather
              name={showConfirmPassword ? 'eye' : 'eye-off'}
              size={18}
              color="#807A7A"
            />
          </TouchableOpacity>
        </View>

        {/* Nút SIGN UP */}
        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpBtnText}>SIGN UP</Text>
          <View style={styles.arrowCircle}>
            <Feather name="arrow-right" size={16} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

        {/* Dòng chữ OR */}
        <Text style={styles.orText}>OR</Text>

        {/* Nút Login with Google */}
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/300/300221.png' }}
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Login with Google</Text>
        </TouchableOpacity>

        {/* Nút Login with Facebook (Icon bo tròn) */}
        <TouchableOpacity style={styles.socialButton}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/124/124010.png' }}
            style={[styles.socialIcon, { borderRadius: 12 }]}
          />
          <Text style={styles.socialButtonText}>Login with Facebook</Text>
        </TouchableOpacity>

        {/* Chuyển sang Đăng nhập */}
        <View style={styles.signInRow}>
          <Text style={styles.alreadyAccountText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
            <Text style={styles.signInLinkText}>Signin</Text>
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
    marginBottom: 15,
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#120D26',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#000000',
  },
  signUpButton: {
    backgroundColor: '#5669FF',
    borderRadius: 15,
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginTop: 15,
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
  signUpBtnText: {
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
  orText: {
    textAlign: 'center',
    color: '#9D9898',
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 55,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E4DFDF',
    marginBottom: 15,
  },
  socialIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  socialButtonText: {
    fontSize: 15,
    color: '#120D26',
  },
  signInRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 15,
  },
  alreadyAccountText: {
    color: '#120D26',
    fontSize: 15,
  },
  signInLinkText: {
    color: '#5669FF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});