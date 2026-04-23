# SkyPath - Autonomous Drone Flight Path Optimization

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green)](https://fastapi.tiangolo.com/)
[![Aero/AI](https://img.shields.io/badge/Aero%2FAI-Drone%20Optimization-orange)](https://www.faa.gov/uas/)

An AI-powered flight path optimization engine for autonomous drone fleet management and delivery operations.

## 🌟 Features

- **Real-time Optimization**: Dynamic flight path calculation using advanced AI algorithms
- **Fleet Management**: Monitor and control multiple drones simultaneously
- **Weather Integration**: Predictive weather modeling for safe flight planning
- **Energy Efficiency**: Battery-optimized routing to maximize flight range
- **Collision Avoidance**: Automatic obstacle detection and rerouting
- **Geofencing**: No-fly zone detection and regulatory compliance
- **Glassmorphism UI**: Premium dark mode design with smooth animations
- **Multi-drone Coordination**: Swarm intelligence for complex delivery tasks

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

### Backend
- **FastAPI** - Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation

## 📦 Installation

### Prerequisites
- Node.js 18+
- Python 3.9+

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3005`

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8005`

## 🚀 Usage

1. **Register Drones**: Add your drone fleet to the system
2. **Define Waypoints**: Set up delivery locations and routes
3. **Configure Constraints**: Set battery limits, no-fly zones, and priority levels
4. **Optimize Paths**: Run the optimization engine to calculate efficient routes
5. **Monitor Operations**: Track fleet status in real-time during missions

## 📁 Project Structure

```
SkyPath/
├── code/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── FlightMap.jsx
│   │   │   │   ├── DroneFleet.jsx
│   │   │   │   ├── PathOptimizer.jsx
│   │   │   │   └── WeatherPanel.jsx
│   │   │   ├── App.jsx
│   │   │   ├── main.jsx
│   │   │   └── index.css
│   │   ├── package.json
│   │   └── vite.config.js
│   └── backend/
│       ├── main.py
│       └── requirements.txt
├── docs/
│   └── Abstract.md
└── README.md
```

## 🔧 API Endpoints

- `GET /api/drones` - List all drones
- `GET /api/drones/{id}` - Get specific drone details
- `GET /api/flight-paths` - List all flight paths
- `POST /api/optimize` - Run path optimization
- `GET /api/weather` - Get current weather conditions
- `GET /api/health` - Health check

## 🚁 Optimization Features

- **Genetic Algorithms**: Evolutionary route optimization
- **Machine Learning**: Predictive traffic and weather modeling
- **Swarm Intelligence**: Coordinated multi-drone operations
- **Dynamic Rerouting**: Real-time path adjustment
- **Battery Optimization**: Energy-efficient routing
- **Time Windows**: Delivery time constraint handling

## 🌤️ Weather Integration

- Real-time weather data from multiple sources
- Predictive modeling along flight paths
- Wind pattern analysis
- Visibility and cloud cover monitoring
- Automated weather-based rerouting

## 🔒 Safety Features

- Geofencing with no-fly zone detection
- Collision avoidance using sensor fusion
- Emergency landing site identification
- Battery level monitoring and alerts
- Regulatory compliance documentation

## 🌐 Roadmap

- [ ] Integration with commercial drone platforms
- [ ] Advanced ML model training
- [ ] Mobile app for field operators
- [ ] Integration with logistics management systems
- [ ] Autonomous swarm operations
- [ ] Beyond visual line of sight (BVLOS) support

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 📧 Contact

For inquiries, contact the Vitarn development team.
