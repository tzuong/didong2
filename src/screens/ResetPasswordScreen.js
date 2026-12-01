import React, { useState } from 'react';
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

export default function ResetPasswordScreen({ route, navigation }) {
  // Nhận email truyền từ các màn hình trước (nếu có)
  const { email: initialEmail } = route.params || {};
  const [email, setEmail] = useState(initialEmail || '');

  // Xử lý khi nhấn nút SEND
  const handleSend = () => {
    if (!email || email.trim() === '') {
      Alert.alert('Notification', 'Please enter your email address!');
      return;
    }
    // Chuyển tiếp sang trang Verification và truyền email sang
    navigation.navigate('Verification', { email: email.trim() });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Nút Back quay lại */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#120D26" />
        </TouchableOpacity>

        {/* Tiêu đề Trang */}
        <Text style={styles.screenTitle}>Resset Password</Text>
        
        <Text style={styles.subTitle}>
          Please enter your email address to request a password reset
        </Text>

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

        {/* Nút SEND */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendBtnText}>SEND</Text>
          <View style={styles.arrowCircle}>
            <Feather name="arrow-right" size={16} color="#FFFFFF" />
          </View>
        </TouchableOpacity>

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
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E4DFDF',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 30,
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
  sendButton: {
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
  sendBtnText: {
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
});