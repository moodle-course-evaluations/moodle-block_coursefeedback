import {AnyText, LangString, MultilangString} from "./model";
import {createContext, Fragment, useContext} from "react";
import LangStr from "@moodle/lms/block_coursefeedback/lang_str";

export const LanguageContext = createContext(["en"]);

function translateMultilangString(text: MultilangString): string {
    const preferredLanguages = useContext(LanguageContext) ?? [];
    for (const lang of preferredLanguages) {
        if (lang in text) {
            return text[lang];
        }
    }

    return text.en ?? Object.values(text)[0];
}

export function Translated({text}: { text: AnyText }) {
    // TODO: What about formats?
    if (typeof text === "string") {
        return text;
    }

    if (typeof text === "object" && "identifier" in text && "component" in text) {
        return <LangStr {...text as LangString}/>;
    }

    return <span dangerouslySetInnerHTML={{__html: translateMultilangString(text)}}/>;
}