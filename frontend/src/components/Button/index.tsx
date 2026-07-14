import MuiButton, { ButtonProps as MuiButtonProps } from '@mui/material/Button';

export type ButtonProps = MuiButtonProps;

export function Button({ children, ...rest }: ButtonProps) {
  return <MuiButton {...rest}>{children}</MuiButton>;
}
