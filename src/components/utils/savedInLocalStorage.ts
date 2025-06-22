import storage from "@/src/data/rnmmkv/storage";
import { TCoinsObj, TSubscriptionResult } from "@/src/types/types";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";

export const storeCachedPremium = async (premiumStatus: boolean) => {
    storage.set(USER_PREMIUM_STATUS_STORAGE_KEY, premiumStatus);
}
export const storeUserSub = async (userSubStatus: TSubscriptionResult) => {
    storage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, JSON.stringify(userSubStatus));
}
export const storeCoinsObj = async (coinsObj: TCoinsObj) => {
    storage.set(USER_COINS_STORAGE_KEY, JSON.stringify(coinsObj));
}