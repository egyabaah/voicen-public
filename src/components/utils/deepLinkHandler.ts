import { Routes } from "@/src/types/Enums";
import { router } from "expo-router";

export default async function deepLinkHandler(data: {url: string | null}) {
    // console.log(data)
    if (data.url === 'trackplayer://notification.click') {
      // TODO: Add logic for handling notification clicks
    }
    router.replace(Routes.HOME)
}