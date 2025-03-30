import React, { createContext, useContext, useEffect, useState } from "react";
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

type UserContextType = {
    isPremium: boolean;
    isNew: boolean;
    isStandard: boolean;
    totalCoins: number;
    fetchPremiumStatus: () => Promise<boolean>;
    fetchTotalCoins: () => Promise<void>;
    presentPaywall: () => Promise<void>;
};



const UserContext = createContext<UserContextType>({
    isPremium: false,
    isNew: false,
    isStandard: false,
    totalCoins: 0,
    fetchPremiumStatus: async () => Promise.resolve(false),
    fetchTotalCoins: async() => Promise.resolve(),
    presentPaywall: () => Promise.resolve()
});

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const session = useSelector((state: RootState) => state.auth.session);
    const [isRCInitialized, setRCInitialized] = useState<boolean>(false);
    const [cachedPremium, setCachedPremium] = useState<boolean | undefined>(secStorage.getBoolean(USER_PREMIUM_STATUS_STORAGE_KEY));
    // const [sbUserSubObj, setSbUserSubObj] = useState<TSubcriptionResult | undefined>(JSON.parse(secStorage.getString(USER_PREMIUM_STATUS_STORAGE_KEY) ?? 'undefined'));
    const [sbUserSubObj, setSbUserSubObj] = useState<TSubscriptionResult | undefined>(() => {
        const storedValue = secStorage.getString(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY);
        // console.log("STRED VSL: ", storedValue)
        if (!storedValue) return undefined;
        return storedValue ? JSON.parse(storedValue) as TSubscriptionResult : undefined;
    });
    const [isPremium, setIsPremium] = useState<boolean>(cachedPremium ?? false);
    const [isNew, setIsNew] = useState<boolean>(sbUserSubObj?.st === "n" ? true : false);
    const [totalCoins, setTotalCoins] = useState<number>(0);
    const [coinsObj, setCoinsObj] = useState<{ totalCoins: number } | undefined>(() => {
        const storedValue = secStorage.getString(USER_COINS_STORAGE_KEY);
        // console.log("STORED VALUE: ", storedValue);
        if (!storedValue) return undefined;
        return JSON.parse(storedValue) as { totalCoins: number };
    });
    const [shouldShowAds, setShouldShowAds] = useState(false);
    // console.log("IS_NEW: ", sbUserSubObj);
    // console.log("IS_NEW: ", isNew);
    // console.log("IS_PREMIUM: ", isPremium);

    const isConnected = useNetInfo().isConnected;
    const initializeRC = async () => {
        try {
            if (session && !isRCInitialized) {
                const userId = session.user.id;
                Purchases.setLogLevel(LOG_LEVEL.VERBOSE);
                // Purchases.setLogLevel(LOG_LEVEL.DEBUG);
    
                if (Platform.OS === 'ios') {
                    Purchases.configure({apiKey: REVENUECAT_APPLE_API_KEY, appUserID: userId});
                } else if (Platform.OS === 'android') {
                    Purchases.configure({apiKey: REVENUECAT_GOOGLE_API_KEY, appUserID: userId});
                }
                // const customer = await Purchases.getCustomerInfo();
                // console.log("USER: ", customer);
                setRCInitialized(true);
            }
        } catch (error) {
            setRCInitialized(false);
        }
    }

    const fetchPremiumStatus = async (): Promise<boolean> => {
        const cachedIsNew = sbUserSubObj?.st === "n" ? true : false;
        let ssa: boolean = true;
        try {

            // console.log("HERE IN GHANA")

            const { entitlements } = await Purchases.getCustomerInfo();
            let isPremium: boolean = Object.keys(entitlements.active).includes("Premium");
            secStorage.set(USER_PREMIUM_STATUS_STORAGE_KEY, isPremium);
            // console.log(entitlements);

    
            if (isPremium) {
                // return true;
                setCachedPremium(isPremium);
                setIsPremium(isPremium);
                
                ssa = false;
            } else {
                // Fallback to backend check for "new" users
                // const {data: sessionData} = await supabase.auth.getSession();
                // if (session && !sessionData) {
                //     console.log("UPFPS01:", sessionData)
                //     // const uis = await supabase.auth.initialize();
                //     // const ui = await supabase.auth.setSession(session);
                // }
                // console.log("USER:", sessionData.session?.user)
                const { data, error } = await supabase.rpc('get_user_subscription');
                // console.log("DATA: ", data)
        
                if (error) {
                    // console.log(error)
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
        
                    // console.log(data)
            
            
                    // Store data.u_st in cache
                    setSbUserSubObj(data as TSubscriptionResult);
                    secStorage.set(SB_USER_SUBSCRIPTION_STATUS_STORAGE_KEY, data);
            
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
            return isPremium;
        } catch {
            // Fetch cached value;
            setIsPremium(cachedPremium || false);
            
            // setIsNew(sbUserSubObj?.st === "n" ? true : false);
            if (cachedIsNew){
                ssa = false;
            } else {
                ssa = true;
            }
            setIsNew(cachedIsNew);
            // set
            return false;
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
                setTotalCoins(coinsObj?.totalCoins || 0)
                return;
            }
            let totalCoins = Number(data);
            setTotalCoins(totalCoins);
            setCoinsObj({ totalCoins: totalCoins });
            // console.log("Total coins:", totalCoins);
        } catch (error) {
            setTotalCoins(coinsObj?.totalCoins || 0)
        }
        
    };

    const presentPaywallIfNeededAsync = async () => {
        try{
            // console.log("customer", customer);
            
            await presentPaywallIfNeeded();
            await fetchPremiumStatus();
            // await presentPaywall();
        } catch (e) {
            console.log(JSON.stringify(e));
        }
    }

    useEffect(() => {
        // console.log("IS_NEW: ", sbUserSubObj);
        // console.log("IS_NEW: ", isNew);
        // console.log("IS_PREMIUM: ", isPremium);
        initializeRC();
        fetchPremiumStatus();
        fetchTotalCoins();

        return ()=> {

        }
    }, [isConnected]);
    // }, [isConnected, session]);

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
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
};
