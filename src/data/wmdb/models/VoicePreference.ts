import { Model } from "@nozbe/watermelondb"
import { TableNames } from "../enums/TableNames";
import { text } from "@nozbe/watermelondb/decorators"
import { VoicePreferenceColumns } from "../enums/TableColumns";

export default class VoicePreference extends Model {
    static table = TableNames.VOICE_PREFERENCE;

    
    @text(VoicePreferenceColumns.LANGUAGE_CODE) language!: string;
    @text(VoicePreferenceColumns.VOICE_ID) voice?: string; 
    @text(VoicePreferenceColumns.LOCALE) locale?: string; 
}