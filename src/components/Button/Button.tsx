import "./Button.scss";

type Props = {
  children: React.ReactNode;
  variant: "fill" | "outline";
  size: "sm" | "md" | "xl";
  weight?: "md" | "xl";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = ({
  children,
  variant,
  size,
  weight = "md",
  className,
  ...props
}: Props) => {
  return (
    <button
      className={`button button_size-${size} button_weight-${weight} ${variant === "fill" ? "button_fill" : "button_outline"} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
