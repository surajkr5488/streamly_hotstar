import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

/**
 * Thin wrapper around expo-secure-store.
 *
 * SecureStore isn't available on web, so we fall back to an in-memory
 * map there (fine for a demo; a real web build would use an httpOnly
 * cookie or a different storage strategy entirely).
 */

const memoryStore = new Map<string, string>();
const isWeb = Platform.OS === "web";

export const secureStorage = {
  async getItem(key: string): Promise<string | null> {
    if (isWeb) return memoryStore.get(key) ?? null;
    return SecureStore.getItemAsync(key);
  },

  async setItem(key: string, value: string): Promise<void> {
    if (isWeb) {
      memoryStore.set(key, value);
      return;
    }
    await SecureStore.setItemAsync(key, value);
  },

  async removeItem(key: string): Promise<void> {
    if (isWeb) {
      memoryStore.delete(key);
      return;
    }
    await SecureStore.deleteItemAsync(key);
  },
};

export const AUTH_SESSION_KEY = "streamly_auth_session";
