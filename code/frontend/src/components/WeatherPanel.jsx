import { motion } from 'framer-motion'
import { Cloud, Wind, Eye, Thermometer } from 'lucide-react'

const WeatherPanel = ({ weather }) => {
  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <Cloud className="w-6 h-6 text-aero-sky" />
        Weather Conditions
      </h2>

      <div className="space-y-4">
        <div className="p-4 bg-glass-100 rounded-xl text-center">
          <div className="text-4xl mb-2">☀️</div>
          <div className="font-bold text-lg">{weather.condition}</div>
          <div className="text-sm text-gray-400">Clear skies</div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-glass-100 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Wind className="w-4 h-4 text-aero-orange" />
              <span className="text-xs text-gray-400">Wind Speed</span>
            </div>
            <p className="font-bold">{weather.wind_speed} km/h</p>
          </div>
          <div className="p-3 bg-glass-100 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="w-4 h-4 text-aero-amber" />
              <span className="text-xs text-gray-400">Visibility</span>
            </div>
            <p className="font-bold">{weather.visibility} km</p>
          </div>
          <div className="p-3 bg-glass-100 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Thermometer className="w-4 h-4 text-aero-sky" />
              <span className="text-xs text-gray-400">Temperature</span>
            </div>
            <p className="font-bold">24°C</p>
          </div>
          <div className="p-3 bg-glass-100 rounded-xl">
            <div className="flex items-center gap-2 mb-1">
              <Cloud className="w-4 h-4 text-aero-yellow" />
              <span className="text-xs text-gray-400">Cloud Cover</span>
            </div>
            <p className="font-bold">15%</p>
          </div>
        </div>

        <div className="p-3 bg-aero-green/10 border border-aero-green/30 rounded-xl">
          <div className="flex items-center gap-2 text-sm text-aero-green">
            <span className="font-semibold">✓ Optimal flying conditions</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherPanel
