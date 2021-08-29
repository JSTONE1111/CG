import MUIButton from "@material-ui/core/Button";
import { MouseEvent } from 'react';

type ButtonVariant = "text" | "contained" | "outlined";

interface ButtonProps {
	variant: ButtonVariant;
	onClick: (e: MouseEvent<HTMLButtonElement>) => unknown;
}

const Button = (props: ButtonProps) => {
	return <MUIButton {...props}>Text</MUIButton>;
};

export default Button;
