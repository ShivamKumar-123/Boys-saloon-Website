/**
 * HairStyle3DViewer Component
 * 
 * Interactive 3D hairstyle preview using Three.js / React Three Fiber.
 * Features:
 * - Rotatable 3D head model
 * - Switchable hairstyles
 * - Zoom controls
 * - Touch/mouse interaction
 */

import React, { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, RotateCcw, Loader2, AlertTriangle } from 'lucide-react'

/**
 * WebGL Context Loss Handler
 */
const ContextLossHandler = ({ onContextLost, onContextRestored }) => {
  const { gl } = useThree()
  
  useEffect(() => {
    const canvas = gl.domElement
    
    const handleContextLost = (event) => {
      event.preventDefault()
      console.warn('WebGL context lost')
      onContextLost?.()
    }
    
    const handleContextRestored = () => {
      console.log('WebGL context restored')
      onContextRestored?.()
    }
    
    canvas.addEventListener('webglcontextlost', handleContextLost)
    canvas.addEventListener('webglcontextrestored', handleContextRestored)
    
    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost)
      canvas.removeEventListener('webglcontextrestored', handleContextRestored)
    }
  }, [gl, onContextLost, onContextRestored])
  
  return null
}

// Hairstyle configurations
const HAIRSTYLES = {
  fade: {
    name: 'Fade Haircut',
    topColor: '#1a1a1a',
    sideColor: '#0a0a0a',
    topHeight: 0.15,
    sideHeight: 0.02,
  },
  undercut: {
    name: 'Undercut',
    topColor: '#2a2a2a',
    sideColor: '#0a0a0a',
    topHeight: 0.25,
    sideHeight: 0.01,
  },
  buzzcut: {
    name: 'Buzz Cut',
    topColor: '#1a1a1a',
    sideColor: '#1a1a1a',
    topHeight: 0.03,
    sideHeight: 0.03,
  },
  pompadour: {
    name: 'Pompadour',
    topColor: '#2a2a2a',
    sideColor: '#0f0f0f',
    topHeight: 0.35,
    sideHeight: 0.05,
  },
  texturedcrop: {
    name: 'Textured Crop',
    topColor: '#252525',
    sideColor: '#0a0a0a',
    topHeight: 0.2,
    sideHeight: 0.04,
  },
}

/**
 * 3D Head Model Component
 * Creates a stylized head with interchangeable hairstyles
 */
const HeadModel = ({ hairstyle, isRotating }) => {
  const groupRef = useRef()
  const style = HAIRSTYLES[hairstyle] || HAIRSTYLES.fade

  // Auto-rotate when enabled
  useFrame((state, delta) => {
    if (isRotating && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.5
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Head base */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="#e8d5c4" roughness={0.8} />
      </mesh>

      {/* Face features - simplified */}
      {/* Eyes */}
      <mesh position={[-0.3, 0.15, 0.85]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      <mesh position={[0.3, 0.15, 0.85]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>

      {/* Eyebrows */}
      <mesh position={[-0.3, 0.35, 0.9]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.25, 0.04, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
      <mesh position={[0.3, 0.35, 0.9]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.25, 0.04, 0.05]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>

      {/* Nose */}
      <mesh position={[0, -0.05, 0.95]}>
        <boxGeometry args={[0.15, 0.25, 0.15]} />
        <meshStandardMaterial color="#dcc5b4" roughness={0.9} />
      </mesh>

      {/* Ears */}
      <mesh position={[-1, 0, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#dcc5b4" roughness={0.8} />
      </mesh>
      <mesh position={[1, 0, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#dcc5b4" roughness={0.8} />
      </mesh>

      {/* Hair - Top */}
      <mesh position={[0, 0.5 + style.topHeight / 2, 0]}>
        <cylinderGeometry args={[0.85, 0.9, style.topHeight + 0.5, 32]} />
        <meshStandardMaterial color={style.topColor} roughness={0.9} />
      </mesh>

      {/* Hair - Sides (fade effect) */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[1.02, 1.02, 0.6, 32, 1, true]} />
        <meshStandardMaterial 
          color={style.sideColor} 
          roughness={0.95}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Hair texture overlay for top */}
      <mesh position={[0, 0.7 + style.topHeight / 2, 0.1]}>
        <sphereGeometry args={[0.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial 
          color={style.topColor} 
          roughness={1}
        />
      </mesh>

      {/* Neck */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.4, 0.5, 0.8, 16]} />
        <meshStandardMaterial color="#dcc5b4" roughness={0.8} />
      </mesh>
    </group>
  )
}

/**
 * Loading component for 3D scene
 */
const LoadingFallback = () => (
  <Html center>
    <div className="flex flex-col items-center gap-2 text-white">
      <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
      <span className="text-sm">Loading 3D Preview...</span>
    </div>
  </Html>
)

/**
 * Main HairStyle3DViewer Component
 */
const HairStyle3DViewer = ({ 
  selectedStyle = 'fade',
  onStyleChange,
  className = '' 
}) => {
  const [isRotating, setIsRotating] = useState(true)
  const [zoom, setZoom] = useState(5)
  const [contextLost, setContextLost] = useState(false)
  const [canvasKey, setCanvasKey] = useState(0)
  const controlsRef = useRef()

  // Zoom controls
  const handleZoomIn = () => setZoom(prev => Math.max(3, prev - 1))
  const handleZoomOut = () => setZoom(prev => Math.min(8, prev + 1))
  const handleReset = () => {
    setZoom(5)
    setIsRotating(true)
    if (controlsRef.current) {
      controlsRef.current.reset()
    }
  }

  // Handle context loss/restore
  const handleContextLost = () => setContextLost(true)
  const handleContextRestored = () => setContextLost(false)
  
  // Retry by remounting the canvas
  const handleRetry = () => {
    setContextLost(false)
    setCanvasKey(prev => prev + 1)
  }

  // Show error state if context is lost
  if (contextLost) {
    return (
      <div className={`relative ${className}`}>
        <div className="aspect-square w-full rounded-2xl overflow-hidden bg-gradient-to-b from-dark-800 to-dark-900 flex items-center justify-center">
          <div className="text-center p-6">
            <AlertTriangle size={48} className="mx-auto text-yellow-500 mb-4" />
            <h3 className="text-white font-semibold mb-2">3D Preview Unavailable</h3>
            <p className="text-dark-400 text-sm mb-4">WebGL context was lost. This can happen due to GPU resource limits.</p>
            <motion.button
              className="px-4 py-2 rounded-lg bg-primary-500 text-dark-950 font-medium"
              onClick={handleRetry}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Try Again
            </motion.button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {/* 3D Canvas */}
      <div className="aspect-square w-full rounded-2xl overflow-hidden bg-gradient-to-b from-dark-800 to-dark-900">
        <Canvas
          key={canvasKey}
          camera={{ position: [0, 0, zoom], fov: 50 }}
          dpr={[1, 2]}
          gl={{ 
            antialias: true,
            powerPreference: 'default',
            failIfMajorPerformanceCaveat: false
          }}
          onCreated={({ gl }) => {
            gl.setClearColor('#1a1a2e')
          }}
        >
          <Suspense fallback={<LoadingFallback />}>
            {/* Context loss handler */}
            <ContextLossHandler 
              onContextLost={handleContextLost}
              onContextRestored={handleContextRestored}
            />
            
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <spotLight
              position={[10, 10, 10]}
              angle={0.15}
              penumbra={1}
              intensity={1}
              castShadow
            />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />

            {/* Head Model */}
            <HeadModel hairstyle={selectedStyle} isRotating={isRotating} />

            {/* Environment and shadows */}
            <ContactShadows
              position={[0, -2, 0]}
              opacity={0.5}
              scale={10}
              blur={2}
              far={4}
            />
            <Environment preset="studio" />

            {/* Controls */}
            <OrbitControls
              ref={controlsRef}
              enablePan={false}
              minDistance={3}
              maxDistance={8}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.5}
              onStart={() => setIsRotating(false)}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Control buttons */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <motion.button
          className="p-2 rounded-lg bg-dark-900/80 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 transition-colors"
          onClick={handleZoomIn}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Zoom In"
        >
          <ZoomIn size={18} />
        </motion.button>
        <motion.button
          className="p-2 rounded-lg bg-dark-900/80 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 transition-colors"
          onClick={handleZoomOut}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Zoom Out"
        >
          <ZoomOut size={18} />
        </motion.button>
        <motion.button
          className="p-2 rounded-lg bg-dark-900/80 backdrop-blur-sm border border-white/10 text-white hover:bg-white/10 transition-colors"
          onClick={handleReset}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Reset View"
        >
          <RotateCcw size={18} />
        </motion.button>
      </div>

      {/* Auto-rotate indicator */}
      <div className="absolute top-4 left-4">
        <motion.button
          className={`
            px-3 py-1.5 rounded-full text-xs font-medium
            backdrop-blur-sm border transition-colors
            ${isRotating 
              ? 'bg-primary-500/20 border-primary-500/50 text-primary-400' 
              : 'bg-dark-900/80 border-white/10 text-dark-400'
            }
          `}
          onClick={() => setIsRotating(!isRotating)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {isRotating ? 'Auto-Rotating' : 'Paused'}
        </motion.button>
      </div>

      {/* Current style label */}
      <div className="absolute bottom-4 left-4">
        <div className="px-4 py-2 rounded-xl bg-dark-900/80 backdrop-blur-sm border border-white/10">
          <span className="text-xs text-dark-400">Current Style</span>
          <p className="text-white font-medium">
            {HAIRSTYLES[selectedStyle]?.name || 'Unknown'}
          </p>
        </div>
      </div>
    </div>
  )
}

// Export hairstyles for use in selector
export { HAIRSTYLES }
export default HairStyle3DViewer
