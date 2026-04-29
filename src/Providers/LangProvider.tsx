import { createContext, useState, useContext } from "react";

type Lang = 'el' | 'en';

type LangContextType = {
    lang: Lang;
    setLang: (lang: Lang) => void;
}

const LangContext = createContext<LangContextType>({
    lang: "el",
    setLang: () => { }
});

export const LangProvider = ({ children }: { children: React.ReactNode }) => {
    const [lang, setLang] = useState<Lang>("el");

    return <LangContext value={{ lang, setLang }}>{children}</LangContext>
}

export const useLang = () => {
    return useContext(LangContext);
}
