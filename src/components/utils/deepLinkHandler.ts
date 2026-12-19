import { Routes } from "@/src/types/Enums";
import { router } from "expo-router";

export default async function deepLinkHandler(data: {url: string | null}) {
    if (data.url === 'trackplayer://notification.click' || !data.url) {
      // TODO: Add logic for handling notification clicks
      return;
    } else if (data.url.startsWith("http")){
      return;
    }

    router.push({pathname: "/(app)/(tabs)", params: {filePath: data.url}});
}