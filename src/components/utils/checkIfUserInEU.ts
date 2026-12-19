import { useEffect, useState } from 'react';
import * as Localization from 'expo-localization';

const useIsUserInEU = () => {
    const [isInEU, setIsInEU] = useState<boolean | null>(null);

    useEffect(() => {
        const checkEU = () => {
            // Get the user's country code from the locale
            const userCountryCode = Localization.getLocales()[0]?.regionCode;

            // List of EU country codes
            const euCountryCodes = [
                'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU',
                'IS', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI',
                'ES', 'SE', 'CH', 'NO', 'LI'
            ];

            if (userCountryCode && euCountryCodes.includes(userCountryCode)) {
                setIsInEU(true);
            } else {
                setIsInEU(false);
            }
        };

        checkEU();
    }, []);

    return isInEU;
};

export default useIsUserInEU;
