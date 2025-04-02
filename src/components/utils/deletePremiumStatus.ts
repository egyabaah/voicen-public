import { secStorage } from "@/src/data/rnmmkv/storage";
import { SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, USER_PREMIUM_STATUS_STORAGE_KEY } from "../others/constants";
import { database } from "@/src/data/wmdb/database";

export async function deletePremiumStatus() {
    await database.localStorage.remove(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY);
    await database.localStorage.remove(USER_COINS_STORAGE_KEY);
    await database.localStorage.remove(USER_PREMIUM_STATUS_STORAGE_KEY);
}