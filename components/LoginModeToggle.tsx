'use client';

export type LoginMode = 'password' | 'code';

const OPTIONS: [LoginMode, string][] = [
  ['password', 'Password'],
  ['code', 'Email me a code'],
];

export default function LoginModeToggle({
  mode,
  onChange,
}: {
  mode: LoginMode;
  onChange: (mode: LoginMode) => void;
}) {
  return (
    <div role="group" aria-label="Sign-in method" className="mb-4 flex gap-1 rounded-[13px] border border-line bg-white/65 p-1">
      {OPTIONS.map(([value, text]) => (
        <button
          key={value}
          type="button"
          aria-pressed={mode === value}
          onClick={() => onChange(value)}
          className={`flex-1 rounded-[10px] px-3 py-2 text-sm font-semibold transition-colors ${
            mode === value ? 'bg-ink text-white' : 'text-slate hover:text-ink'
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
