import { secStorage } from "@/src/data/rnmmkv/storage";
import storage from "@/src/data/rnmmkv/storage";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";

export async function deletePremiumStatus() {
    storage.remove(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY);
    storage.remove(USER_COINS_STORAGE_KEY);
    storage.remove(USER_PREMIUM_STATUS_STORAGE_KEY);
}