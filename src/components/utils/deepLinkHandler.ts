import { Routes } from "@/src/types/Enums";
import { router } from "expo-router";

export default async function deepLinkHandler(data: {url: string | null}) {
    // console.log(data)
    if (data.url === 'trackplayer://notification.click' || !data.url) {
      // TODO: Add logic for handling notification clicks
      return;
    } else if (data.url.startsWith("http")){
      return;
    }
    router.replace({pathname: Routes.ADD, params: {filePath: data.url}});
}