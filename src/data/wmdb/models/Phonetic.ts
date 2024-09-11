import { Model } from "@nozbe/watermelondb"
import { TableNames } from "../enums/TableNames";
import { text } from "@nozbe/watermelondb/decorators"
import { PronunciationDictionaryColumns } from "../enums/TableColumns";

export default class Phonetic extends Model {
    static table = TableNames.PRONOUNCIATION_DICTIONARY;

    
    @text(PronunciationDictionaryColumns.WORD) word!: string;
    @text(PronunciationDictionaryColumns.PHONETIC) phonetic!: string;
}