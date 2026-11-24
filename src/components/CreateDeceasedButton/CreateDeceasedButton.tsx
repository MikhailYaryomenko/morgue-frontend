import "./CreateDeceasedButton.css";

interface CreateDeceasedButtonProps {
	onClick: () => void;
	disabled?: boolean;
}

export default function CreateDeceasedButton({
	onClick,
	disabled = false,
}: CreateDeceasedButtonProps) {
	return (
		<button
			className="create-deceased-button"
			onClick={onClick}
			disabled={disabled}
			type="button"
		>
			Create deceased
		</button>
	);
}
