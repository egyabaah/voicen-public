import { PrefixType } from "./Enums";

type TNonBreakingPrefixes = {
    [key: string]: {[key: string]: PrefixType}
}

export const NonBreakingPrefixes: TNonBreakingPrefixes = {
    "en": {
        "mr": 1, "mrs": 1, "ms": 1, "dr": 1, "prof": 1, "gen": 1, "maj": 1, "sgt": 1, "capt": 1, "lt": 1
    }
};