import { useEffect, useMemo } from 'react';
import { usePageHeaderActions } from '../../context/PageHeaderActionsContext';

/**
 * Yıl seçiciyi SimpleHeader sağ üstüne yerleştirir (sayfa gövdesinde uzun çubuk göstermez).
 */
function HeaderYearSelect({
  value,
  options,
  onChange,
  'aria-label': ariaLabel = 'Yıl seç',
}) {
  const { setActions } = usePageHeaderActions();

  const normalizedOptions = useMemo(
    () => options.map((opt) => (typeof opt === 'object' ? opt : { value: opt, label: String(opt) })),
    [options],
  );

  useEffect(() => {
    setActions(
      <select
        className="form-control year-select year-select--header"
        aria-label={ariaLabel}
        value={value}
        onChange={onChange}
      >
        {normalizedOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>,
    );

    return () => setActions(null);
  }, [ariaLabel, normalizedOptions, onChange, setActions, value]);

  return null;
}

export default HeaderYearSelect;
