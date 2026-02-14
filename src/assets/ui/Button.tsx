import clsx from 'clsx';

interface ButtonProps {
    type?: "submit" | "reset" | "button" | undefined
    text?: string,
    href?: string,
    onClick: () => void,
    variant?: "primary" | "secondary" | "outline",
    disabled?: boolean,
    fullWidth?: boolean,
    className?: string,
    icon?: React.ReactNode,
    iconPosition?: "right" | "left",
}

const Button = (props: ButtonProps) => {
    const variantStyles = {
        primary: "bg-white text-black hover:bg-gray-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300",
        secondary: "bg-transparent text-white border border-white/30 hover:bg-white hover:text-black hover:border-transparent transition-all duration-300",
        outline: "bg-transparent text-white border border-white/20 hover:bg-white/10",
    }
    const defaultStyles = "hover:scale-105 active:scale-95 z-40 cursor-pointer flex justify-center items-center h-12 min-w-[140px] px-8 rounded-full font-barlow font-medium text-sm tracking-[0.15em] uppercase transition-transform duration-300"
    return <>
        <button
            disabled={props.disabled}
           className={clsx(defaultStyles, props.variant ? variantStyles[props.variant] : variantStyles.primary, props.className)}
            onClick={props.onClick}
            type={props.type}
        >
            <span className=" flex justify-center items-center gap-2">
                {props.iconPosition === 'left' && props.icon}
                {props.text}
                {props.iconPosition !== 'left' && props.icon}
            </span>
        </button>
    </>;
};

export default Button;
