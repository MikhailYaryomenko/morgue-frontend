import en from "../../locales/en.json";
import ru from "../../locales/ru.json";

const translations = { en, ru };

import styles from "./deceasedExamplePage.module.css";

export default function DeceasedExamplePage() {
	const language = "en";
	const t = translations[language];

	return (
		<div>
			<label htmlFor="name">
				{t.deceasedExample.enterDeceasedNumber}
			</label>
			<input
				className={styles.input}
				type="text"
				id="name"
				name="name"
				required
			/>
		</div>
	);
}
