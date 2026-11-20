import {AnyText, LangString} from "./model";
import {createContext, useContext} from "react";
import LangStr from "@moodle/lms/block_coursefeedback/lang_str";

export const LanguageContext = createContext(["en"]);

export function Translated({text}: { text: AnyText }) {
    if (typeof text === "string") {
        return text;
    }

    if (typeof text === "object" && "identifier" in text && "component" in text) {
        return <LangStr {...text as LangString}/>;
    }

    const preferredLanguages = useContext(LanguageContext);

    for (const lang of preferredLanguages) {
        if (lang in text) {
            return text[lang];
        }
    }

    return Object.values(text)[0];
}