"use client"

import React, { useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useTheme } from 'next-themes'

interface CustomCursorProps {
  children?: React.ReactNode
}

const CustomCursor: React.FC<CustomCursorProps> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [cursorType, setCursorType] = useState<'default' | 'button' | 'option' | 'text'>('default')
  const { theme } = useTheme()
  
  // Mouse position tracking
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Smooth spring animations
  const springConfig = { damping: 25, stiffness: 700 }
  const cursorX = useSpring(mouseX, springConfig)
  const cursorY = useSpring(mouseY, springConfig)
  
  // Cursor size transforms
  const cursorSize = useTransform(
    useMotionValue(isHovering ? 1 : 0),
    [0, 1],
    [12, 24]
  )
  
  const cursorScale = useSpring(isHovering ? 1.5 : 1, springConfig)
  const cursorOpacity = useSpring(isVisible ? 1 : 0, { damping: 20 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    // Track hover states for different elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        setIsHovering(true)
        setCursorType('button')
      } else if (target.closest('[data-cursor="option"]')) {
        setIsHovering(true)
        setCursorType('option')
      } else if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.contentEditable === 'true') {
        setIsHovering(true)
        setCursorType('text')
      } else {
        setIsHovering(false)
        setCursorType('default')
      }
    }

    const handleMouseDown = () => {
      setIsClicking(true)
    }

    const handleMouseUp = () => {
      setIsClicking(false)
    }

    // Check if device supports hover (not touch device)
    const mediaQuery = window.matchMedia('(hover: hover)')
    
    if (mediaQuery.matches) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseleave', handleMouseLeave)
      document.addEventListener('mouseenter', handleMouseEnter)
      document.addEventListener('mouseover', handleMouseOver)
      document.addEventListener('mousedown', handleMouseDown)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [mouseX, mouseY])

  // Don't render cursor on touch devices
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  
  useEffect(() => {
    const checkTouchDevice = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
    }
    
    checkTouchDevice()
    window.addEventListener('resize', checkTouchDevice)
    
    return () => window.removeEventListener('resize', checkTouchDevice)
  }, [])

  if (isTouchDevice) {
    return <>{children}</>
  }

  // Cursor colors based on theme and type
  const getCursorColor = () => {
    const baseColor = theme === 'dark' ? '#ffffff' : '#1f2937'
    
    switch (cursorType) {
      case 'button':
        return theme === 'dark' ? '#3b82f6' : '#2563eb'
      case 'option':
        return theme === 'dark' ? '#10b981' : '#059669'
      case 'text':
        return theme === 'dark' ? '#f59e0b' : '#d97706'
      default:
        return baseColor
    }
  }

  const getCursorGlow = () => {
    switch (cursorType) {
      case 'button':
        return '0 0 20px rgba(59, 130, 246, 0.5)'
      case 'option':
        return '0 0 20px rgba(16, 185, 129, 0.5)'
      case 'text':
        return '0 0 20px rgba(245, 158, 11, 0.5)'
      default:
        return 'none'
    }
  }

  return (
    <>
      {children}
      
      {/* Main Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: cursorOpacity,
        }}
      >
        <motion.div
          className="relative"
          style={{
            scale: cursorScale,
          }}
        >
          {/* Outer ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-white"
            style={{
              width: cursorSize,
              height: cursorSize,
              x: '-50%',
              y: '-50%',
              boxShadow: getCursorGlow(),
            }}
            animate={{
              scale: isClicking ? 0.8 : 1,
            }}
            transition={{ duration: 0.1 }}
          />
          
          {/* Inner dot */}
          <motion.div
            className="absolute rounded-full bg-white"
            style={{
              width: cursorSize,
              height: cursorSize,
              x: '-50%',
              y: '-50%',
              backgroundColor: getCursorColor(),
            }}
            animate={{
              scale: isClicking ? 0.6 : 1,
            }}
            transition={{ duration: 0.1 }}
          />
          
          {/* Click ripple effect */}
          {isClicking && (
            <motion.div
              className="absolute rounded-full border border-white"
              style={{
                width: cursorSize,
                height: cursorSize,
                x: '-50%',
                y: '-50%',
              }}
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Cursor trail (optional) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998]"
        style={{
          x: cursorX,
          y: cursorY,
          opacity: cursorOpacity,
        }}
      >
        <motion.div
          className="absolute rounded-full bg-white/20"
          style={{
            width: 6,
            height: 6,
            x: '-50%',
            y: '-50%',
          }}
          animate={{
            scale: isHovering ? 1.5 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </>
  )
}

export default CustomCursor 