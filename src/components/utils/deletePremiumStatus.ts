import { secStorage } from "@/src/data/rnmmkv/storage";
import storage from "@/src/data/rnmmkv/storage";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";

export async function deletePremiumStatus() {
    storage.delete(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY);
    storage.delete(USER_COINS_STORAGE_KEY);
    storage.delete(USER_PREMIUM_STATUS_STORAGE_KEY);
}