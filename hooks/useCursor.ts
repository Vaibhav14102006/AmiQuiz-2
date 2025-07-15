import { useState, useEffect } from 'react'

export type CursorType = 'default' | 'button' | 'option' | 'text' | 'disabled'

interface UseCursorReturn {
  cursorProps: {
    'data-cursor': CursorType
    onMouseEnter: () => void
    onMouseLeave: () => void
  }
  setCursorType: (type: CursorType) => void
}

export const useCursor = (type: CursorType = 'default'): UseCursorReturn => {
  const [cursorType, setCursorType] = useState<CursorType>(type)

  const cursorProps = {
    'data-cursor': cursorType,
    onMouseEnter: () => setCursorType(type),
    onMouseLeave: () => setCursorType('default'),
  }

  return {
    cursorProps,
    setCursorType,
  }
}

// Predefined cursor props for common elements
export const cursorProps = {
  button: {
    'data-cursor': 'button' as const,
  },
  option: {
    'data-cursor': 'option' as const,
  },
  text: {
    'data-cursor': 'text' as const,
  },
  disabled: {
    'data-cursor': 'disabled' as const,
  },
} 