import { Routes } from "@/src/types/Enums";
import { router } from "expo-router";
import { ShareIntent } from "expo-share-intent";

export default async function shareIntentHandler(intent: ShareIntent) {
    // console.log(intent)
    if (intent.type === "file" && intent.files && intent.files[0]){
        router.push({pathname: Routes.ADD, params: {filePath: intent.files[0].path}});
    } else if ((intent.type === "text" || intent.type === "weburl") && intent.text) {
        router.push({pathname: Routes.INPUTTEXT, params: {initialText: intent.text}});
    }
    return;
}