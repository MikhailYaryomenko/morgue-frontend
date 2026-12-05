import type React from "react";

import styles from "./deceasedList.module.css";

type DeceasedListProps = {
	children: React.ReactNode;
};

export default function DeceasedList({ children }: DeceasedListProps) {
	return <div className={styles.list}>{children}</div>;
}
