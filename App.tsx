/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Alert, StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import OTPVerificationScreen from './src/screens/OTPVerificationScreen';
import { mockOtpService } from './src/services/otpServices';
import { EMAIL } from './src/configs/OtpConstant';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <OTPVerificationScreen
        destination={EMAIL}
        service={mockOtpService}
        onVerified={() => Alert.alert('Verified', 'Your code was accepted.')}
      />
    </SafeAreaProvider>
  );
}

export default App;
