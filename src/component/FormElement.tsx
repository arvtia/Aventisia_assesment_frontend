import { CaretDown } from "@phosphor-icons/react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: boolean;
}

export const FormField = ({
  label,
  error,
  children,
}: {
  label: string;
  error?: boolean;
  children: React.ReactNode;
}) => (
  <div className="space-y-1.5">
    <label className="text-[11px] font-bold text-neutral-500 uppercase tracking-wider px-0.5">
      {label} {error && <span className="text-red-500">*</span>}
    </label>
    {children}
  </div>
);

export const FormInput = ({ label, ...props }: InputProps) => (
  <FormField label={label}>
    <input
      {...props}
      className="w-full border border-neutral-200 rounded-lg p-2.5 text-sm outline-none bg-white
                 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all 
                 placeholder:text-neutral-300 text-neutral-800 font-medium"
    />
  </FormField>
);

export const FormSelect = ({ label, options, ...props }: any) => (
  <FormField label={label}>
    <div className="relative group">
      <select
        {...props}
        className="w-full appearance-none border border-neutral-200 rounded-lg p-2.5 text-sm bg-white
                   focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all 
                   outline-none cursor-pointer text-neutral-800 font-medium"
      >
        {options.map((opt: string) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <CaretDown
        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none group-focus-within:text-indigo-500 transition-colors"
        size={14}
        weight="bold"
      />
    </div>
  </FormField>
);
