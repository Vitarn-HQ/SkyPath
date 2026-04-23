import { motion } from 'framer-motion'
import { Route, Zap, Clock, TrendingUp } from 'lucide-react'

const PathOptimizer = ({ flightPaths }) => {
  const metrics = [
    { label: 'Total Distance', value: '1,245 km', icon: Route, color: 'text-aero-orange' },
    { label: 'Est. Time', value: '4h 32m', icon: Clock, color: 'text-aero-amber' },
    { label: 'Energy Efficiency', value: '+23%', icon: Zap, color: 'text-aero-sky' },
    { label: 'Optimization Gain', value: '18%', icon: TrendingUp, color: 'text-aero-yellow' },
  ]

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Route className="w-6 h-6 text-aero-orange" />
        Path Optimization Metrics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {metrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 bg-glass-100 rounded-xl"
          >
            <metric.icon className={`w-5 h-5 ${metric.color} mb-2`} />
            <p className="text-gray-400 text-xs mb-1">{metric.label}</p>
            <p className="text-xl font-bold">{metric.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold text-sm text-gray-400">Optimized Flight Paths</h3>
        {flightPaths.slice(0, 3).map((path) => (
          <div key={path.id} className="flex items-center justify-between p-3 bg-glass-100 rounded-xl">
            <div>
              <div className="font-semibold">{path.name}</div>
              <div className="text-xs text-gray-400">{path.start} → {path.end}</div>
            </div>
            <div className="text-right">
              <div className="font-bold text-aero-green">{path.distance} km</div>
              <div className="text-xs text-gray-400">{path.duration}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PathOptimizer
