// shared/lib/hooks/useDebounce.ts
import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
	const [debouncedValue, setDebouncedValue] = useState<T>(value)

	useEffect(() => {
		// Устанавливаем таймер
		const timer = setTimeout(() => {
			setDebouncedValue(value)
		}, delay)

		// Очищаем таймер при каждом изменении value или delay
		return () => {
			clearTimeout(timer)
		}
	}, [value, delay])

	return debouncedValue
}
