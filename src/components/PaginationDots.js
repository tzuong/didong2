import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Component hiển thị hộp thoại màu xanh ở phía dưới
export default function BottomOnboardingCard({ title, description, onNext, onSkip }) {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.textContainer}>
        {/* Tiêu đề chính */}
        <Text style={styles.titleText}>{title}</Text>
        
        {/* Nội dung mô tả */}
        <Text style={styles.descriptionText}>{description}</Text>
      </View>

      {/* Dấu chấm phân trang và nút điều hướng */}
      <View style={styles.navigationContainer}>
        {/* Nút Skip */}
        <TouchableOpacity onPress={onSkip} style={styles.skipButton}>
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>

        {/* Dấu chấm phân trang */}
        <View style={styles.dotsContainer}>
          {/* Chấm tròn cho trang hiện tại */}
          <View style={styles.dotActive} />
          {/* Chấm tròn cho các trang khác */}
          <View style={styles.dotInactive} />
          <View style={styles.dotInactive} />
        </View>

        {/* Nút Next */}
        <TouchableOpacity onPress={onNext} style={styles.nextButton}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: width,
    height: '40%', // Chiếm 40% chiều cao của view cha
    backgroundColor: '#5669FF', // Màu xanh dương đậm như thiết kế
    borderTopLeftRadius: 30, // Bo góc trên bên trái
    borderTopRightRadius: 30, // Bo góc trên bên phải
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
    position: 'absolute', // Đặt vị trí tuyệt đối ở dưới cùng
    bottom: 0,
    justifyContent: 'space-between',
  },
  textContainer: {
    alignItems: 'center',
    flex: 1, // Chiếm không gian còn lại để đẩy các dấu chấm xuống dưới
    marginTop: 20,
  },
  titleText: {
    fontSize: 26, // Kích thước chữ tiêu đề lớn
    fontWeight: '700', // Chữ đậm
    color: '#FFFFFF', // Màu trắng
    textAlign: 'center', // Căn giữa
    lineHeight: 34, // Khoảng cách giữa các dòng
    fontFamily: 'Roboto-Bold', // Dùng font Roboto nếu có
  },
  descriptionText: {
    fontSize: 16, // Kích thước chữ mô tả nhỏ hơn
    color: '#FFFFFF',
    opacity: 0.8, // Làm chữ mờ hơn một chút
    textAlign: 'center', // Căn giữa
    lineHeight: 24, // Khoảng cách giữa các dòng
    marginTop: 15, // Khoảng cách với tiêu đề
    paddingHorizontal: 15,
    fontFamily: 'Roboto-Regular',
  },
  navigationContainer: {
    flexDirection: 'row', // Sắp xếp các nút Skip, Dots, Next theo hàng ngang
    justifyContent: 'space-between', // Phân bổ khoảng cách đều giữa các nút
    alignItems: 'center',
    width: '100%',
    paddingBottom: 10,
  },
  dotsContainer: {
    flexDirection: 'row', // Chấm phân trang nằm ngang
  },
  dotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF', // Chấm sáng cho trang hiện tại
    marginHorizontal: 5,
  },
  dotInactive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)', // Chấm mờ cho các trang khác
    marginHorizontal: 5,
  },
  skipButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
    fontFamily: 'Roboto-Medium',
  },
  nextButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
    fontFamily: 'Roboto-Medium',
  },
});