export interface IInputProps {
    type?: string;
    name?: string;
    label?: string | number;
    placeholder?: string;
    className?: string;
    inputClassName?: string;
    required?: boolean;
    checked?: boolean;
    value: string;
    dir? : string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onFocus?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onBlur?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    icon?: React.ReactNode;
}

export interface IButtonProps {
    onClick?: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
    disabled?: boolean;
    icon?: React.ReactNode;
    text?: string | number;
    className?: string;
    dir?: string;
    type?: 'submit' | 'reset' | 'button';
}