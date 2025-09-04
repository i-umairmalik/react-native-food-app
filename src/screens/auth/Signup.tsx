import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { RootStackParamList } from '../../navigation/navigation';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type SignUpNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Signup'
>;

interface SignupProps {
  navigation: SignUpNavigationProp;
}

const Signup: React.FC<SignupProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const [emailError, setEmailError] = useState('');

  const emailShake = useSharedValue(0);
  const emailCheckMark = useSharedValue(0);
  const emailErrorHeight = useSharedValue(0);

  const validateEmail = (text: string) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!text) {
      setEmailError('Email is Required');
      return false;
    } else if (!emailRegex.test(text)) {
      setEmailError('Invalid Email Format');
      return false;
    } else {
      setEmailError('');
      return true;
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    // Validate the email
    const isValidEmail = validateEmail(text);
    emailCheckMark.value = withSpring(isValidEmail ? 1 : 0);
    if (!isValidEmail) {
      emailShake.value = withSequence(
        withTiming(-10, {
          duration: 50,
        }),
        withTiming(10, {
          duration: 100,
        }),
        withTiming(0, {
          duration: 50,
        }),
      );
      emailErrorHeight.value = withSpring(20);
    } else {
      emailErrorHeight.value = withSpring(0);
    }
  };

  const emailAnimationStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: emailShake.value,
      },
    ],
  }));

  console.log("emailCheckMark", emailCheckMark.value)

  const emailCheckMarkAnimationStyle = useAnimatedStyle(() => ({
    opacity: emailCheckMark.value,
    transform: [
      {
        scale: emailCheckMark.value,
      },
      {
        rotate: `${emailCheckMark.value * 360}deg`,
      },
    ],
  }));

  const emailErrorStyle = useAnimatedStyle(() => ({
    height: emailErrorHeight.value,
    opacity: emailErrorHeight.value === 0 ? 0 : 1,
    transform: [
      {
        translateY: withSpring(emailErrorHeight.value / 12),
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Sign Up</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        keyboardType="default"
        autoCapitalize="none"
      />
      {/* <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
          value={email}
          onChangeText={handleEmailChange}
      /> */}
      <Animated.View style={[styles.inputContainer, emailAnimationStyle]}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={handleEmailChange}
        />
        {/* <Animated.View style={[styles.checkmark]}>
          <Text style={[styles.checkmarkText, emailCheckMarkAnimationStyle]} />
        </Animated.View> */}
      </Animated.View>
      <Animated.Text style={[styles.errorText, emailErrorStyle]}>
        {emailError}
      </Animated.Text>
      <TextInput style={styles.input} placeholder="Password" secureTextEntry />
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Signup</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.linkText}>Already have an account? Log In</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  button: {
    width: '100%',
    height: 45,
    backgroundColor: '#056edd',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linkText: {
    marginTop: 16,
    color: '#007aff',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: "flex-start",
    justifyContent: "flex-start",
    marginBottom: 5,
  },
  inputComp: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    paddingHorizontal: 15,
    fontSize: 18,
    backgroundColor: '#ffffff',
  },
  checkmark: {
    position: 'absolute',
    right: 15,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#40ad44',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
    color: '#ff5255',
    fontSize: 12,
    marginBottom: 10,
    paddingHorizontal: 15,
  },
});

export default Signup;
