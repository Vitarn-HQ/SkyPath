import { motion } from 'framer-motion'
import { MapPin, Plane } from 'lucide-react'

const FlightMap = ({ flightPaths, drones }) => {
  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <MapPin className="w-6 h-6 text-aero-orange" />
        Flight Map
      </h2>

      <div className="relative h-96 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            <path d="M0,150 L100,120 L200,150 L300,100 L400,130" stroke="#f97316" strokeWidth="2" fill="none" />
            <path d="M50,200 L150,180 L250,220 L350,190" stroke="#f59e0b" strokeWidth="2" fill="none" />
            <circle cx="100" cy="120" r="5" fill="#0ea5e9" />
            <circle cx="200" cy="150" r="5" fill="#0ea5e9" />
            <circle cx="300" cy="100" r="5" fill="#0ea5e9" />
          </svg>
        </div>

        {/* Flight Paths */}
        {flightPaths.map((path, index) => (
          <motion.div
            key={path.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute"
            style={{
              left: `${path.start_x}%`,
              top: `${path.start_y}%`
            }}
          >
            <div className="flex items-center gap-2">
              <Plane className="w-4 h-4 text-aero-orange" />
              <div className="w-24 h-0.5 bg-gradient-to-r from-aero-orange to-aero-amber" />
              <MapPin className="w-4 h-4 text-aero-sky" />
            </div>
          </motion.div>
        ))}

        {/* Drones */}
        {drones.map((drone) => (
          <motion.div
            key={drone.id}
            animate={{
              x: [0, 10, 0],
              y: [0, -10, 0]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute"
            style={{
              left: `${drone.current_x}%`,
              top: `${drone.current_y}%`
            }}
          >
            <div className="w-3 h-3 bg-aero-orange rounded-full animate-pulse" />
          </motion.div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm p-3 rounded-lg">
          <div className="text-xs font-semibold mb-2">Legend</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-aero-orange" />
              <span>Active Path</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-aero-sky" />
              <span>Waypoint</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-aero-amber" />
              <span>Drone</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FlightMap
