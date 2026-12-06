
import './Button.scss';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

function Button({
  children,
  onClick,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      className="custom-button"
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="custom-button__text">
        {children}
      </span>

      <span className="custom-button__icon">
        ♥
      </span>
    </button>
  );
}

export default Button;
