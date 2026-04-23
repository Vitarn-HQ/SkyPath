import { motion } from 'framer-motion'
import { Plane, Battery, Signal, Activity } from 'lucide-react'

const DroneFleet = ({ drones }) => {
  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Plane className="w-6 h-6 text-aero-amber" />
        Drone Fleet
      </h2>

      <div className="space-y-3">
        {drones.map((drone) => (
          <motion.div
            key={drone.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-3 bg-glass-100 rounded-xl border border-glass-200"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${drone.status === 'active' ? 'bg-aero-green' : 'bg-gray-400'} animate-pulse`} />
                <span className="font-semibold">{drone.name}</span>
              </div>
              <span className={`text-xs capitalize ${drone.status === 'active' ? 'text-aero-green' : 'text-gray-400'}`}>
                {drone.status}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="flex items-center gap-1 text-gray-400">
                <Battery className="w-3 h-3" />
                <span>{drone.battery}%</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Signal className="w-3 h-3" />
                <span>{drone.signal}</span>
              </div>
              <div className="flex items-center gap-1 text-gray-400">
                <Activity className="w-3 h-3" />
                <span>{drone.speed} km/h</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default DroneFleet
