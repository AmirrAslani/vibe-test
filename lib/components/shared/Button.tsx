import { IButtonProps } from '@/interface/shared.interface';

const Button = ({
  onClick,
  onMouseEnter,
  onMouseLeave,
  disabled = false,
  icon,
  text,
  className = '',
  type = 'button',
  dir,
}: IButtonProps) => {

  const shouldCenterIcon = !text && icon;

  return (
    <button
      className={`${className} cursor-pointer flex justify-center items-center gap-x-2.5`}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      dir={dir}
      type={type}
    >
      {shouldCenterIcon ? (
        <span className="flex items-center justify-center w-full h-full">
          {icon}
        </span>
      ) : (
        <>
          {text}
          {icon && <>{icon}</>}
        </>
      )}
    </button>
  );
};

export default Button;