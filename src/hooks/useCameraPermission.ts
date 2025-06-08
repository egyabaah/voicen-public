import { useState, useEffect } from 'react';
import { Camera } from 'react-native-vision-camera';
import { useTranslation } from 'react-i18next';
import { useModal } from '../components/contexts/ModalContext';

export const useCameraPermission = () => {
    const { t } = useTranslation();
    const { showAlert } = useModal();
    const [hasPermission, setHasPermission] = useState<boolean | null>(null);

    useEffect(() => {
        requestPermission();
    }, []);

    const requestPermission = async () => {
        const cameraPermission = await Camera.requestCameraPermission();
        setHasPermission(cameraPermission === 'granted');
        return cameraPermission === 'granted';
    };

    const handlePermissionRequest = async () => {
        if (!hasPermission) {
            const granted = await requestPermission();
            if (!granted) {
                showAlert({
                    title: t('general.warning_text'),
                    message: t('scan.no_camera_permission'),
                    confirmText: t('general.settings'),
                    onConfirm: () => {
                        // TODO: Open app settings
                    }
                });
                return false;
            }
            return true;
        }
        return true;
    };

    return {
        hasPermission,
        handlePermissionRequest
    };
}; 