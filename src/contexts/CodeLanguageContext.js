import React, {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
} from "react";

const STORAGE_KEY = "verifik:preferred-code-language:v1";
const LEGACY_STORAGE_KEY = "preferred-language";
const DEFAULT_LANGUAGE = "curl";

const LanguageContext = createContext({
	selectedLanguage: DEFAULT_LANGUAGE,
	updateLanguage: () => {},
	isInitialized: true,
});

function readStoredLanguage() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw);
			if (parsed && typeof parsed.lang === "string" && parsed.lang.trim()) {
				return parsed.lang.trim().toLowerCase();
			}
		}
		const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
		if (legacy && legacy.trim()) {
			return legacy.trim().toLowerCase();
		}
	} catch {
		// Ignore storage access errors (private browsing / restricted storage)
	}
	return null;
}

function writeStoredLanguage(language) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(
			STORAGE_KEY,
			JSON.stringify({ v: 1, lang: language }),
		);
	} catch {
		// Ignore storage quota or security errors
	}
}

export const useLanguage = () => {
	const context = useContext(LanguageContext);
	if (!context) {
		throw new Error("useLanguage must be used within a LanguageProvider");
	}
	return context;
};

export const LanguageProvider = ({ children }) => {
	const [selectedLanguage, setSelectedLanguage] = useState(DEFAULT_LANGUAGE);
	const [isInitialized, setIsInitialized] = useState(false);

	useEffect(() => {
		const saved = readStoredLanguage();
		if (saved && saved !== DEFAULT_LANGUAGE) {
			setSelectedLanguage(saved);
		}
		setIsInitialized(true);
	}, []);

	const updateLanguage = useCallback((language) => {
		if (typeof language !== "string" || !language.trim()) return;
		const normalized = language.trim().toLowerCase();
		setSelectedLanguage(normalized);
		writeStoredLanguage(normalized);
	}, []);

	const value = useMemo(
		() => ({
			selectedLanguage,
			updateLanguage,
			isInitialized,
		}),
		[selectedLanguage, updateLanguage, isInitialized],
	);

	return (
		<LanguageContext.Provider value={value}>
			{children}
		</LanguageContext.Provider>
	);
};
