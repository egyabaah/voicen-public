import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { useMMKV, useMMKVBoolean, useMMKVObject } from "react-native-mmkv";
import { supabase } from "@/src/services/supabase/supabase";
import storage, { secStorage } from "@/src/data/rnmmkv/storage";
import { USER_PREMIUM_STATUS_STORAGE_KEY, USER_COINS_STORAGE_KEY, REVENUECAT_APPLE_API_KEY, REVENUECAT_GOOGLE_API_KEY, SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY } from "../others/constants";
import { useNetInfo } from "@react-native-community/netinfo";
import Purchases, { LOG_LEVEL } from "react-native-purchases";
import { Platform } from "react-native";
import { presentPaywallIfNeeded } from "../purchases/presentPayWall";
import { RootState } from "@/src/state/redux/store";
import { useSelector } from "react-redux";
import { TCoinsObj, TSubscriptionResult } from "@/src/types/types";
import { database } from "@/src/data/wmdb/database";
import { storeCachedPremium, storeCoinsObj, storeUserSub, getCachedPremium, getUserSub, getCoinsObj } from "../utils/savedInLocalStorage";
import { selectIsResettingDatabase } from "@/src/state/redux/auth/authSlice";

type UserContextType = {
    isPremium: boolean;
    isNew: boolean;
    isStandard: boolean;
    totalCoins: number;
    fetchPremiumStatus: () => Promise<boolean>;
    fetchTotalCoins: () => Promise<void>;
    presentPaywall: () => Promise<void>;
};

const defaultState: UserContextType = {
    isPremium: false,
    isNew: false,
    isStandard: false,
    totalCoins: 0,
    fetchPremiumStatus: () => Promise.resolve(false),
    fetchTotalCoins: () => Promise.resolve(),
    presentPaywall: () => Promise.resolve(),
};

const UserContext = createContext<UserContextType>(defaultState);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const session = useSelector((state: RootState) => state.auth.session);
    const isResettingDatabase = useSelector(selectIsResettingDatabase);
    const cachedPremiumRef = useRef<boolean | undefined>(undefined);
    const sbUserSubObjRef = useRef<TSubscriptionResult | undefined>(undefined);
    const coinsObjRef = useRef<TCoinsObj | undefined>(undefined);
    const isLocalDataFetchedRef = useRef<boolean>(false);
    const [isRCInitialized, setRCInitialized] = useState<boolean>(false);
    const [isPremium, setIsPremium] = useState<boolean>(storage.getBoolean(USER_PREMIUM_STATUS_STORAGE_KEY) || false);
    const [isNew, setIsNew] = useState<boolean>(false);
    const [totalCoins, setTotalCoins] = useState<number>(0);
    const [shouldShowAds, setShouldShowAds] = useState(false);
    const isRCInitializingRef = useRef(false);

    const isConnected = useNetInfo().isConnected;
    const initializeRC = async () => {
        try {
            if (isRCInitializingRef.current) return;
            if (session && !isRCInitialized) {
                isRCInitializingRef.current = true;
                const userId = session.user.id;
                // Purchases.setLogLevel(LOG_LEVEL.VERBOSE);
                // Purchases.setLogLevel(LOG_LEVEL.DEBUG);
                if (!userId) return;
                if (Platform.OS === 'ios') {
                    Purchases.configure({apiKey: REVENUECAT_APPLE_API_KEY, appUserID: userId});
                    await Purchases.logIn(userId);
                } else if (Platform.OS === 'android') {
                    Purchases.configure({apiKey: REVENUECAT_GOOGLE_API_KEY, appUserID: userId});
                    await Purchases.logIn(userId);
                }
                // const customer = await Purchases.getCustomerInfo();
                setRCInitialized(true);
            }
        } catch (error) {
            console.error(error)
            setRCInitialized(false);
        } finally {
            isRCInitializingRef.current = false;
        }
    }

    
    const fetchPremiumStatus = async (): Promise<boolean> => {
        const cachedIsNew = sbUserSubObjRef.current?.st === "n" ? true : false;
        let ssa: boolean = true;
        try {


            // await Purchases.getOfferings()
            const { entitlements } = await Purchases.getCustomerInfo();
            let premiumStatus: boolean = Object.keys(entitlements.active).includes("Premium");
            // secStorage.set(USER_PREMIUM_STATUS_STORAGE_KEY, isPremium);
            setIsPremium(premiumStatus);
            await storeCachedPremium(premiumStatus);


    
            if (premiumStatus) {
                // return true;
                cachedPremiumRef.current = premiumStatus;
                setIsPremium(premiumStatus);
                
                ssa = false;
                return premiumStatus
            } else {
                // Fallback to backend check for "new" users
                // const {data: sessionData} = await supabase.auth.getSession();
                // if (session && !sessionData) {
                //     // const uis = await supabase.auth.initialize();
                //     // const ui = await supabase.auth.setSession(session);
                // }
                const { data, error } = await supabase.rpc('get_user_subscription');
        
                if (error) {
                    // return false;
                    // Use cached value
                    // setIsNew(sbUserSubObj?.st === "n" ? true : false);
                    if (cachedIsNew){
                        ssa = false;
                    } else {
                        ssa = true;
                    }
                    setIsNew(cachedIsNew);
                    // return true;

                } else {

                    const { st, i_s } = data as TSubscriptionResult;
        
            
            
                    // Store data.u_st in cache
                    sbUserSubObjRef.current = data as TSubscriptionResult;
                    
                    // setSbUserSubObj(data as TSubscriptionResult);
                    // secStorage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, data);
                    await storeUserSub(sbUserSubObjRef.current);
            
                    if (st === "n"){
                        // Set to true
                        // isPremium = true
                        setIsNew(true);
                        ssa = false;
                    } else {
                        // setShouldShowAds(true);
                        setIsNew(false);
                        ssa = true;
                    }
                }
    
            }
    
    
            
            // setPremiumStatusObj({ isPremium: data.isPremium });
            return premiumStatus;
        } catch {
            // Fetch cached value;
            // setIsPremium(cachedPremiumRef || false);
            setIsPremium(cachedPremiumRef.current || false);
            
            // setIsNew(sbUserSubObj?.st === "n" ? true : false);
            if (cachedIsNew){
                ssa = false;
            } else {
                ssa = true;
            }
            setIsNew(cachedIsNew);
            // set
            // return false;
        } finally {
            setShouldShowAds(ssa);
            return ssa;
        }
    };

    const fetchTotalCoins = async () => {
        try {
            if (isPremium) {
                setTotalCoins(0); // Premium users may not have coins, or you can handle it differently
                return;
            }
    
            const { data, error } = await supabase.rpc('get_available_coins'); // Replace with your RPC function
            if (error) {
                // console.error("Error fetching total coins:", error);
                setTotalCoins(coinsObjRef.current?.totalCoins || 0)
                return;
            }
            let totalCoins = Number(data);
            setTotalCoins(totalCoins);
            // setCoinsObj({ totalCoins: totalCoins });
            storeCoinsObj({ totalCoins: totalCoins })
        } catch (error) {
            setTotalCoins(coinsObjRef.current?.totalCoins || 0)
        }
        
    };

    const presentPaywallIfNeededAsync = async () => {
        try{
            
            // await fetchPremiumStatus();
            await presentPaywallIfNeeded();
            await fetchPremiumStatus();
            // await presentPaywall();
        } catch (e) {
            console.error(JSON.stringify(e));
        }
    }

    

    const fetchData = async () => {
        try {
            // Use new helper functions to get values from MMKV first, then database
            if (!isLocalDataFetchedRef.current) {
                const premiumStatus = await getCachedPremium();
                cachedPremiumRef.current = premiumStatus ?? false;
    
                const userSub = await getUserSub();
                if (userSub) {
                    sbUserSubObjRef.current = userSub;
                }
    
                const coinsObj = await getCoinsObj();
                if (coinsObj) {
                    coinsObjRef.current = coinsObj;
                }
                isLocalDataFetchedRef.current = true;
            }
            await fetchPremiumStatus();
            await fetchTotalCoins();
        } catch (error) {
            console.error("Error fetching from database:", error);
        }
    };
    useEffect(() => {
        if (isResettingDatabase) return;

        const initializeAndFetch = async () => {
            await initializeRC();
            await fetchData();
        };

        initializeAndFetch();
    }, [isConnected, isResettingDatabase, session]);

    // useEffect(()=>{
    // }, [isPremium])

    // useEffect(() => {
    //     if (!isResettingDatabase) {
    //         fetchData();
    //     }
    // }, [isResettingDatabase]);


    // useEffect(() => {
    //     fetchTotalCoins();
    // }, [isPremium]); // Fetch coins whenever premium status changes

    return (
        <UserContext.Provider value={{ 
            isPremium, 
            totalCoins, 
            isNew,
            isStandard: shouldShowAds,
            fetchPremiumStatus, 
            fetchTotalCoins, 
            presentPaywall: presentPaywallIfNeededAsync
        }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    return useContext(UserContext);
};
