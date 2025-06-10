import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useModal } from "@/src/components/contexts/ModalContext";
import { useUser } from "@/src/components/contexts/UserContext";
import { eventEmitter } from "@/src/components/utils/EventEmitter";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";

const TtsErrorAlertHandler: React.FC = () => {
  const { t } = useTranslation();
  const { showAlert } = useModal();
  const { presentPaywall } = useUser();

  useEffect(() => {
    const handleTtsError = (errorDisplayKey: string) => {
      showAlert({
        title: t("general.attention_text"),
        message: t(errorDisplayKey),
      });

      if (errorDisplayKey === "tts.subscription_premium_required" || errorDisplayKey === "tts.coins_insufficient") {
        presentPaywall();
      }
    };

    eventEmitter.on(EventEmitterEvents.TTS_ERROR, handleTtsError);

    return () => {
      eventEmitter.off(EventEmitterEvents.TTS_ERROR, handleTtsError);
    };
  }, [t, showAlert, presentPaywall]);

  return null; // This component doesn't render any UI
};

export default TtsErrorAlertHandler; 