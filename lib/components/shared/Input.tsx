import { IInputProps } from "@/interface/shared.interface";

const Input = ({
  type = 'text',
  name,
  label,
  placeholder = '',
  className = '',
  inputClassName = '',
  required,
  checked,
  value,
  onChange,
  onFocus,
  onBlur,
  icon,
  dir,
}: IInputProps) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      {icon && (
        <div className="absolute right-[8px] top-[11px]">
          {icon}
        </div>
      )}
      <div className='w-full'>
        {label &&
          <label className="block mb-2">{label}</label>
        }
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          required={required}
          checked={checked}
          dir={dir}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          onBlur={onBlur}
          className={`w-full py-3 ${icon ? 'px-8' : 'px-3'} border border-[#E7E7E8] text-sm placeholder:text-[#9E9E9E] placeholder:text-sm rounded-md md:rounded-lg focus:outline-none focus:ring-1 transition focus:border-transparent ${inputClassName}`}
        />
      </div>
    </div>
  );
};

export default Input;