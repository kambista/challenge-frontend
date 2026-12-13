import { useCallback, useMemo, useState } from "react";

/**
 * Util to handle booleans, completely avoids rerenders manually memoizing the resulting object and actions.
 *
 * @example
 * const isEditing = useBoolean();
 * <Button title={isEditing.value ? "Guardar" : "Editar"} onPress={isEditing.toggle} />
 */
export function useBoolean(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue((current) => !current), []);

  return useMemo(() => ({ value, setValue, setTrue, setFalse, toggle }), [value, setTrue, setFalse, toggle]);
}
