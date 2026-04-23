import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plane, MapPin, Route, Zap, Activity, Settings, Play } from 'lucide-react'
import FlightMap from './components/FlightMap'
import DroneFleet from './components/DroneFleet'
import PathOptimizer from './components/PathOptimizer'
import WeatherPanel from './components/WeatherPanel'

function App() {
  const [drones, setDrones] = useState([])
  const [flightPaths, setFlightPaths] = useState([])
  const [isOptimizing, setIsOptimizing] = useState(false)
  const [weather, setWeather] = useState({ condition: 'Clear', wind_speed: 12, visibility: 10 })

  useEffect(() => {
    fetchDrones()
    fetchFlightPaths()
  }, [])

  const fetchDrones = async () => {
    try {
      const response = await fetch('/api/drones')
      const data = await response.json()
      setDrones(data)
    } catch (error) {
      console.error('Error fetching drones:', error)
    }
  }

  const fetchFlightPaths = async () => {
    try {
      const response = await fetch('/api/flight-paths')
      const data = await response.json()
      setFlightPaths(data)
    } catch (error) {
      console.error('Error fetching flight paths:', error)
    }
  }

  const optimizePaths = async () => {
    setIsOptimizing(true)
    try {
      const response = await fetch('/api/optimize', { method: 'POST' })
      const data = await response.json()
      setFlightPaths(data.optimized_paths)
    } catch (error) {
      console.error('Error optimizing paths:', error)
    } finally {
      setIsOptimizing(false)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="glass-card sticky top-4 mx-4 mt-4 p-4 z-50"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="w-8 h-8 text-aero-orange" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-aero-orange to-aero-sky bg-clip-text text-transparent">
              SkyPath
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={optimizePaths}
              disabled={isOptimizing}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                isOptimizing
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-aero-orange to-aero-amber'
              }`}
            >
              <Zap className="w-5 h-5" />
              {isOptimizing ? 'Optimizing...' : 'Optimize Paths'}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Plane className="w-6 h-6 text-aero-orange" />
              <div>
                <p className="text-gray-400 text-sm">Active Drones</p>
                <p className="text-2xl font-bold">{drones.length}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Route className="w-6 h-6 text-aero-amber" />
              <div>
                <p className="text-gray-400 text-sm">Flight Paths</p>
                <p className="text-2xl font-bold">{flightPaths.length}</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Activity className="w-6 h-6 text-aero-sky" />
              <div>
                <p className="text-gray-400 text-sm">Efficiency</p>
                <p className="text-2xl font-bold">94%</p>
              </div>
            </div>
          </div>
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-aero-yellow" />
              <div>
                <p className="text-gray-400 text-sm">Energy Saved</p>
                <p className="text-2xl font-bold">23%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 pb-12 space-y-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <FlightMap flightPaths={flightPaths} drones={drones} />
          </div>
          <div className="space-y-6">
            <WeatherPanel weather={weather} />
            <DroneFleet drones={drones} />
          </div>
        </div>

        <PathOptimizer flightPaths={flightPaths} />
      </motion.div>
    </div>
  )
}

export default App
