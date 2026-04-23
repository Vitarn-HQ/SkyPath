from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import uvicorn
import random

app = FastAPI(title="SkyPath API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Drone(BaseModel):
    id: int
    name: str
    status: str
    battery: float
    signal: str
    speed: float
    current_x: float
    current_y: float
    last_update: str

class FlightPath(BaseModel):
    id: int
    name: str
    start: str
    end: str
    start_x: float
    start_y: float
    distance: float
    duration: str
    optimized: bool = False

class Weather(BaseModel):
    condition: str
    wind_speed: float
    visibility: float
    temperature: float
    cloud_cover: float

# Sample drone data
drones_db = [
    Drone(
        id=1,
        name="Drone Alpha",
        status="active",
        battery=87,
        signal="Strong",
        speed=45,
        current_x=35,
        current_y=40,
        last_update=datetime.now().isoformat()
    ),
    Drone(
        id=2,
        name="Drone Beta",
        status="active",
        battery=92,
        signal="Strong",
        speed=52,
        current_x=55,
        current_y=30,
        last_update=datetime.now().isoformat()
    ),
    Drone(
        id=3,
        name="Drone Gamma",
        status="standby",
        battery=78,
        signal="Medium",
        speed=0,
        current_x=70,
        current_y=60,
        last_update=datetime.now().isoformat()
    ),
]

# Sample flight path data
flight_paths_db = [
    FlightPath(
        id=1,
        name="Route A-B",
        start="Warehouse A",
        end="Distribution B",
        start_x=20,
        start_y=30,
        distance=45.5,
        duration="25 min"
    ),
    FlightPath(
        id=2,
        name="Route B-C",
        start="Distribution B",
        end="Customer C",
        start_x=55,
        start_y=30,
        distance=32.8,
        duration="18 min"
    ),
    FlightPath(
        id=3,
        name="Route C-D",
        start="Customer C",
        end="Hub D",
        start_x=70,
        start_y=60,
        distance=28.3,
        duration="15 min"
    ),
]

@app.get("/")
async def root():
    return {"message": "SkyPath API - Autonomous Drone Flight Path Optimization"}

@app.get("/api/drones", response_model=List[Drone])
async def get_drones():
    # Simulate drone movement
    for drone in drones_db:
        if drone.status == "active":
            drone.current_x = max(0, min(100, drone.current_x + random.uniform(-2, 2)))
            drone.current_y = max(0, min(100, drone.current_y + random.uniform(-2, 2)))
            drone.battery = max(0, drone.battery - random.uniform(0, 0.1))
        drone.last_update = datetime.now().isoformat()
    return drones_db

@app.get("/api/drones/{drone_id}", response_model=Drone)
async def get_drone(drone_id: int):
    drone = next((d for d in drones_db if d.id == drone_id), None)
    if not drone:
        raise HTTPException(status_code=404, detail="Drone not found")
    return drone

@app.get("/api/flight-paths", response_model=List[FlightPath])
async def get_flight_paths():
    return flight_paths_db

@app.post("/api/optimize")
async def optimize_paths():
    # Simulate path optimization
    optimized_paths = []
    for path in flight_paths_db:
        optimized = FlightPath(
            id=path.id,
            name=f"{path.name} (Optimized)",
            start=path.start,
            end=path.end,
            start_x=path.start_x,
            start_y=path.start_y,
            distance=round(path.distance * 0.85, 1),  # 15% improvement
            duration=path.duration,
            optimized=True
        )
        optimized_paths.append(optimized)
    
    return {
        "optimized_paths": optimized_paths,
        "efficiency_gain": 15.0,
        "energy_saved": 23.0
    }

@app.get("/api/weather", response_model=Weather)
async def get_weather():
    return Weather(
        condition="Clear",
        wind_speed=random.uniform(8, 15),
        visibility=random.uniform(8, 12),
        temperature=random.uniform(20, 28),
        cloud_cover=random.uniform(10, 20)
    )

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "drones_count": len(drones_db),
        "active_drones": len([d for d in drones_db if d.status == "active"]),
        "flight_paths_count": len(flight_paths_db)
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8005)
