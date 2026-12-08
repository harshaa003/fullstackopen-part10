
import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCESS_TOKEN = 'accessToken';

class AuthStorage {
  async getAccessToken(): Promise<string | null> {
    return AsyncStorage.getItem(ACCESS_TOKEN);
  }

  async setAccessToken(accessToken: string): Promise<void> {
    await AsyncStorage.setItem(ACCESS_TOKEN, accessToken);
  }

  async removeAccessToken(): Promise<void> {
    await AsyncStorage.removeItem(ACCESS_TOKEN);
  }
}

export const authStorage = new AuthStorage();

export default AuthStorage;
