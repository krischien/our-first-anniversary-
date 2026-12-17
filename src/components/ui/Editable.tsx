import { useEffect, useRef, type HTMLAttributes, type KeyboardEvent } from 'react';
import { useEditModeContext } from '@/context/EditModeContext';

interface EditableProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange' | 'children'> {
  editKey: string;
  value: string;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'div';
  multiline?: boolean;
}

export function Editable({
  editKey,
  value,
  as: Tag = 'p',
  multiline = false,
  className = '',
  ...rest
}: EditableProps) {
  const { enabled, getEdit, setEdit } = useEditModeContext();
  const display = getEdit(editKey, value);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current && ref.current.textContent !== display) {
      ref.current.textContent = display;
    }
  }, [display]);

  if (!enabled) {
    return (
      <Tag className={className} {...rest}>
        {display}
      </Tag>
    );
  }

  const onBlur = () => {
    const next = ref.current?.textContent ?? '';
    if (next !== display) setEdit(editKey, next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!multiline && event.key === 'Enter') {
      event.preventDefault();
      ref.current?.blur();
    }
  };

  return (
    <Tag
      ref={ref as never}
      className={`outline-none focus:ring-1 focus:ring-outline rounded-xs ${className}`}
      contentEditable
      suppressContentEditableWarning
      spellCheck
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      {...rest}
    />
  );
}
