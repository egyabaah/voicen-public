import React, { createContext, useContext, useState } from "react";
import DefaultAlertDialog from "../modals/DefaultAlertDialog";
import LoadingModal from "../modals/LoadingModal";
import { TAlertDialogProps, TLoadingModalProps } from "@/src/types/props";

type ModalContextType = {
    showAlert: (params: AlertParams) => void;
    hideAlert: () => void;
    showLoading: (params: LoadingParams) => void;
    hideLoading: () => void;
    changeLoadingModalProps: (params: Partial<LoadingParams>) => void;
};

type AlertParams = Omit<TAlertDialogProps, "visible" | "changeVisibility">;

type LoadingParams = Omit<TLoadingModalProps, "visible" | "changeVisibility">;

// const ini: LoadingParams = {loadingText: "Testing....", disableClosePressable: false};

// const ti : AlertParams = {title: "Testing...", message: "Test", confirmText: "Cancel", cancelText: "Cancel", onConfirm: () => {}, onCancel: () => {}}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
    // Alert state
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertParams, setAlertParams] = useState<AlertParams | null>(null);

    // Loading state
    const [loadingVisible, setLoadingVisible] = useState(false);
    const [loadingParams, setLoadingParams] = useState<LoadingParams | null>(null);

    const showAlert = (params: AlertParams) => {
        setAlertParams(params);
        setAlertVisible(true);
    };

    const hideAlert = () => {
        setAlertVisible(false);
        setAlertParams(null);
    };

    const showLoading = (params: LoadingParams) => {
        setLoadingParams(params);
        setLoadingVisible(true);
    };

    const hideLoading = () => {
        setLoadingVisible(false);
        setLoadingParams(null);
    };

    // Change loading text dynamically without hiding the modal
    const changeLoadingModalProps = (params: Partial<LoadingParams>) => {
        setLoadingParams((prev) => prev ? { ...prev, ...params } : null);
    }

    return (
        <ModalContext.Provider value={{ showAlert, hideAlert, showLoading, hideLoading, changeLoadingModalProps }}>
            {children}
            
            {/* Alert Modal */}
            {alertParams && (
                <DefaultAlertDialog
                    visible={alertVisible}
                    changeVisibility={setAlertVisible}
                    title={alertParams.title}
                    message={alertParams.message}
                    confirmText={alertParams.confirmText}
                    cancelText={alertParams.cancelText}
                    onConfirm={alertParams.onConfirm}
                    onCancel={alertParams.onCancel}
                />
            )}

            {/* Loading Modal */}
            {loadingVisible && (<LoadingModal
                visible={loadingVisible}
                changeVisibility={setLoadingVisible}
                loadingText={loadingParams?.loadingText}
                disableClosePressable={loadingParams?.disableClosePressable}
                onDismissModal={loadingParams?.onDismissModal}
            />)}
        </ModalContext.Provider>
    );
}

export function useModal() {
    const context = useContext(ModalContext);
    if (context === undefined) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
}
