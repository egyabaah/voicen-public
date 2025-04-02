import { database } from "@/src/data/wmdb/database";
import { TCoinsObj, TSubscriptionResult } from "@/src/types/types";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";

export const storeCachedPremium = async (premiumStatus: boolean) => {
    await database.localStorage.set<boolean>(USER_PREMIUM_STATUS_STORAGE_KEY, premiumStatus);
}
export const storeUserSub = async (userSubStatus: TSubscriptionResult) => {
    await database.localStorage.set<TSubscriptionResult>(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, userSubStatus);
}
export const storeCoinsObj = async (coinsObj: TCoinsObj) => {
    await database.localStorage.set<TCoinsObj>(USER_COINS_STORAGE_KEY, coinsObj);
}