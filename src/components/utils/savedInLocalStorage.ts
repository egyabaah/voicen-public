import storage from "@/src/data/rnmmkv/storage";
import { TCoinsObj, TSubscriptionResult } from "@/src/types/types";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";
import { database } from "@/src/data/wmdb/database";

export const storeCachedPremium = async (premiumStatus: boolean) => {
    storage.set(USER_PREMIUM_STATUS_STORAGE_KEY, premiumStatus);
    await database.localStorage.set<boolean>(USER_PREMIUM_STATUS_STORAGE_KEY, premiumStatus);
}

export const storeUserSub = async (userSubStatus: TSubscriptionResult) => {
    storage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, JSON.stringify(userSubStatus));
    await database.localStorage.set<TSubscriptionResult>(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, userSubStatus);
}

export const storeCoinsObj = async (coinsObj: TCoinsObj) => {
    storage.set(USER_COINS_STORAGE_KEY, JSON.stringify(coinsObj));
    await database.localStorage.set<TCoinsObj>(USER_COINS_STORAGE_KEY, coinsObj);
}

// Helper functions to retrieve values
export const getCachedPremium = async (): Promise<boolean | null> => {
    // Try MMKV first
    const mmkvValue = storage.getBoolean(USER_PREMIUM_STATUS_STORAGE_KEY);
    if (mmkvValue !== undefined) {
        return mmkvValue;
    }
    
    // Fallback to database
    try {
        const dbValue = await database.localStorage.get<boolean>(USER_PREMIUM_STATUS_STORAGE_KEY);
        return dbValue ?? null;
    } catch (error) {
        console.warn('Failed to get premium status from database:', error);
        return null;
    }
}

export const getUserSub = async (): Promise<TSubscriptionResult | null> => {
    // Try MMKV first
    const mmkvValue = storage.getString(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY);
    if (mmkvValue !== undefined) {
        try {
            return JSON.parse(mmkvValue) as TSubscriptionResult;
        } catch (error) {
            console.warn('Failed to parse subscription status from MMKV:', error);
        }
    }
    
    // Fallback to database
    try {
        const dbValue = await database.localStorage.get<TSubscriptionResult>(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY);
        return dbValue ?? null;
    } catch (error) {
        console.warn('Failed to get subscription status from database:', error);
        return null;
    }
}

export const getCoinsObj = async (): Promise<TCoinsObj | null> => {
    // Try MMKV first
    const mmkvValue = storage.getString(USER_COINS_STORAGE_KEY);
    if (mmkvValue !== undefined) {
        try {
            return JSON.parse(mmkvValue) as TCoinsObj;
        } catch (error) {
            console.warn('Failed to parse coins object from MMKV:', error);
        }
    }
    
    // Fallback to database
    try {
        const dbValue = await database.localStorage.get<TCoinsObj>(USER_COINS_STORAGE_KEY);
        return dbValue ?? null;
    } catch (error) {
        console.warn('Failed to get coins object from database:', error);
        return null;
    }
}