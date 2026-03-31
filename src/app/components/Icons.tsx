import type { CSSProperties } from 'react';

type IconProps = {
  className?: string;
  style?: CSSProperties;
};

export function SparklesIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5.5 11.5 7 7l4.5-1.5L7 4 5.5-.5 4 4 .5 5.5 4 7zm10 7L17 14l4.5-1.5L17 11l-1.5-4.5L14 11l-4.5 1.5L14 14zm1-17L17 0l.5 1.5L19 2l-1.5.5L17 4l-.5-1.5L15 2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CopyIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M8 8V5.75A2.75 2.75 0 0 1 10.75 3h7.5A2.75 2.75 0 0 1 21 5.75v7.5A2.75 2.75 0 0 1 18.25 16H16v2.25A2.75 2.75 0 0 1 13.25 21h-7.5A2.75 2.75 0 0 1 3 18.25v-7.5A2.75 2.75 0 0 1 5.75 8zm8 0h2.25c.414 0 .75-.336.75-.75v-1.5a1.25 1.25 0 0 0-1.25-1.25h-7.5A1.25 1.25 0 0 0 9 5.75V8zm-2.75 1.5h-7.5A1.25 1.25 0 0 0 4.5 10.75v7.5c0 .69.56 1.25 1.25 1.25h7.5c.69 0 1.25-.56 1.25-1.25v-7.5c0-.69-.56-1.25-1.25-1.25"
        fill="currentColor"
      />
    </svg>
  );
}

export function TrashIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9 3.75A1.75 1.75 0 0 1 10.75 2h2.5A1.75 1.75 0 0 1 15 3.75V5h4.25a.75.75 0 0 1 0 1.5h-.69l-.8 11.1A2.75 2.75 0 0 1 15.01 20H8.99a2.75 2.75 0 0 1-2.74-2.4l-.8-11.1h-.7a.75.75 0 0 1 0-1.5H9zm1.5 1.25V3.75a.25.25 0 0 0-.25-.25h-2.5a.25.25 0 0 0-.25.25V5zm-2.75 2.5.74 10.01c.04.66.59 1.17 1.25 1.17h6.02c.66 0 1.21-.51 1.25-1.17l.74-10.01zm2.2 1.25c.41 0 .75.34.75.75v6a.75.75 0 0 1-1.5 0v-6c0-.41.34-.75.75-.75m4.1 0c.41 0 .75.34.75.75v6a.75.75 0 0 1-1.5 0v-6c0-.41.34-.75.75-.75"
        fill="currentColor"
      />
    </svg>
  );
}

export function SearchIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13m0-1.5a8 8 0 1 0 4.94 14.29l4.38 4.38a.75.75 0 1 0 1.06-1.06l-4.38-4.38A8 8 0 0 0 10.5 2.5"
        fill="currentColor"
      />
    </svg>
  );
}

export function BookIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6.25 4h11A2.75 2.75 0 0 1 20 6.75v10.5A2.75 2.75 0 0 1 17.25 20h-11A3.25 3.25 0 0 1 3 16.75V7.25A3.25 3.25 0 0 1 6.25 4m0 1.5A1.75 1.75 0 0 0 4.5 7.25v9.5c0 .97.78 1.75 1.75 1.75H7V5.5zm2.25 13h8.75c.69 0 1.25-.56 1.25-1.25V6.75c0-.69-.56-1.25-1.25-1.25H8.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function AlertIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2.75a9.25 9.25 0 1 1 0 18.5 9.25 9.25 0 0 1 0-18.5m0 1.5a7.75 7.75 0 1 0 0 15.5 7.75 7.75 0 0 0 0-15.5m0 3.25c.41 0 .75.34.75.75v5.5a.75.75 0 0 1-1.5 0v-5.5c0-.41.34-.75.75-.75m0 9.75a1 1 0 1 1 0-2 1 1 0 0 1 0 2"
        fill="currentColor"
      />
    </svg>
  );
}

export function CheckIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.03 6.97a.75.75 0 0 1 0 1.06l-9 9a.75.75 0 0 1-1.06 0l-4-4a.75.75 0 1 1 1.06-1.06l3.47 3.47 8.47-8.47a.75.75 0 0 1 1.06 0"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m12 2.75 2.78 5.63 6.22.9-4.5 4.39 1.06 6.2L12 16.95 6.44 19.87l1.06-6.2L3 9.28l6.22-.9z"
        fill="currentColor"
      />
    </svg>
  );
}

export function PanelIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4.75 4h14.5A1.75 1.75 0 0 1 21 5.75v12.5A1.75 1.75 0 0 1 19.25 20H4.75A1.75 1.75 0 0 1 3 18.25V5.75A1.75 1.75 0 0 1 4.75 4m0 1.5a.25.25 0 0 0-.25.25v12.5c0 .14.11.25.25.25h3.5V5.5zm5 13h9.5a.25.25 0 0 0 .25-.25V5.75a.25.25 0 0 0-.25-.25h-9.5z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CloseIcon({ className, style }: IconProps) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m6.97 6.97 4.53 4.53 4.53-4.53a.75.75 0 1 1 1.06 1.06l-4.53 4.53 4.53 4.53a.75.75 0 1 1-1.06 1.06l-4.53-4.53-4.53 4.53a.75.75 0 1 1-1.06-1.06l4.53-4.53-4.53-4.53a.75.75 0 0 1 1.06-1.06"
        fill="currentColor"
      />
    </svg>
  );
}
