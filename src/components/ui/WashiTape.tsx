interface WashiTapeProps {
  className?: string;
}

export function WashiTape({ className = '' }: WashiTapeProps) {
  return <div className={`washi-tape ${className}`} aria-hidden="true" />;
}
