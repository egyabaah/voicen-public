import { secStorage } from "@/src/data/rnmmkv/storage";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";

export function deletePremiumStatus() {
    secStorage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, '');
    secStorage.set(USER_COINS_STORAGE_KEY, '');
    secStorage.set(USER_PREMIUM_STATUS_STORAGE_KEY, false);
}