import { check, request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';
import { Alert, Platform } from 'react-native';

export const requestCameraPermission = async () => {
  if (Platform.OS !== 'ios') return true;

  const status = await check(PERMISSIONS.IOS.CAMERA);

  if (status === RESULTS.GRANTED) return true;

  if (status === RESULTS.DENIED) {
    const result = await request(PERMISSIONS.IOS.CAMERA);
    return result === RESULTS.GRANTED;
  }

  if (status === RESULTS.BLOCKED) {
    Alert.alert(
      'Permission Required',
      'Camera permission is blocked. Please enable it from settings.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: openSettings },
      ],
    );
  }

  return false;
};
