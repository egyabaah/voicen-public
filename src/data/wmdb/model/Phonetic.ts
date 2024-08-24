import { Model } from "@nozbe/watermelondb"
import { TableNames } from "../enums/TableNames";
import { text } from "@nozbe/watermelondb/decorators"

export default class Phonetic extends Model {
    static table = TableNames.PRONOUNCIATION_DICTIONARY;

    
    @text("word") word!: string;
    @text("phonetic") phonetic!: string;
}