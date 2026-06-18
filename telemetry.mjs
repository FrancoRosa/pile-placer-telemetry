import { io } from "socket.io-client";

const socket = io("http://localhost:10000");

let latestTelemetry = null;

socket.on("data", (payload) => {
  latestTelemetry = payload;
});

socket.on("connect_error", (err) => {
  console.error("Telemetry service connection error:", err.message);
});

export async function getLocations() {
  if (!latestTelemetry || !latestTelemetry.lat || !latestTelemetry.lng) {
    return null;
  }
  return {
    lat: latestTelemetry.lat,
    lng: latestTelemetry.lng,
    height: latestTelemetry.height
  };
}

export async function gettilts() {
  if (!latestTelemetry) {
    return null;
  }
  return {
    pitch: latestTelemetry.pitch,
    heading: latestTelemetry.heading
  };
}