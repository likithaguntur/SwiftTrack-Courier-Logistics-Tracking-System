
import { useEffect, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

// MAP MARKER ICON
const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

L.Marker.prototype.options.icon = defaultIcon

// AUTOMATIC ZOOM TO ROUTE
function FitMapBounds({ points }) {
  const map = useMap()

  useEffect(() => {
    if (points && points.length > 1) {
      map.fitBounds(points, {
        padding: [45, 45]
      })
    }
  }, [map, points])

  return null
}

// SHIPMENT MAP
function ShipmentMap({ source, destination }) {
  const [routeData, setRouteData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mapError, setMapError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadRoute() {
      if (!source || !destination) {
        setMapError('Source or destination is not available.')
        setLoading(false)
        return
      }

      setLoading(true)
      setMapError('')
      setRouteData(null)

      try {
        // GET LOCATION COORDINATES
        async function getCoordinates(place) {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(place + ', India')}`
          )

          if (!response.ok) {
            throw new Error('Unable to find location.')
          }

          const data = await response.json()

          if (!data.length) {
            throw new Error(`Location not found: ${place}`)
          }

          return [
            Number(data[0].lat),
            Number(data[0].lon)
          ]
        }

        // SOURCE AND DESTINATION
        const sourceCoordinates = await getCoordinates(source)
        const destinationCoordinates = await getCoordinates(destination)

        // OSRM ROAD ROUTE
        const routeResponse = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${sourceCoordinates[1]},${sourceCoordinates[0]};${destinationCoordinates[1]},${destinationCoordinates[0]}?overview=full&geometries=geojson`
        )

        if (!routeResponse.ok) {
          throw new Error('Unable to calculate road route.')
        }

        const routeResult = await routeResponse.json()

        if (
          routeResult.code !== 'Ok' ||
          !routeResult.routes ||
          !routeResult.routes.length
        ) {
          throw new Error('Road route not available for these locations.')
        }

        const route = routeResult.routes[0]

        // CONVERT ROUTE COORDINATES
        const routeCoordinates = route.geometry.coordinates.map(
          ([longitude, latitude]) => [latitude, longitude]
        )

        if (!cancelled) {
          setRouteData({
            sourceCoordinates,
            destinationCoordinates,
            routeCoordinates,
            distance: (route.distance / 1000).toFixed(2),
            duration: Math.round(route.duration / 60)
          })
        }

      } catch (error) {
        if (!cancelled) {
          setMapError(error.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadRoute()

    return () => {
      cancelled = true
    }
  }, [source, destination])

  if (loading) {
    return (
      <div style={{ marginTop: '25px' }}>
        <h3>Shipment Route Map</h3>
        <p>Calculating road route...</p>
      </div>
    )
  }

  if (mapError) {
    return (
      <div style={{
        marginTop: '25px',
        padding: '15px',
        background: '#fff1f2',
        color: '#be123c',
        borderRadius: '8px'
      }}>
        <h3>Shipment Route Map</h3>
        <p>{mapError}</p>
      </div>
    )
  }

  if (!routeData) return null

  return (
    <div style={{ marginTop: '30px' }}>

      {/* MAP HEADING */}
      <div style={{ marginBottom: '15px' }}>
        <h3 style={{
          margin: '0 0 6px',
          color: '#1e293b'
        }}>
          Shipment Route Map
        </h3>

        <p style={{
          margin: 0,
          color: '#64748b'
        }}>
          {source} → {destination}
        </p>
      </div>

      {/* ROUTE INFORMATION */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '12px',
        marginBottom: '18px'
      }}>

        <div style={{
          padding: '15px',
          background: '#eff6ff',
          borderRadius: '10px'
        }}>
          <p style={{ margin: '0 0 5px', color: '#64748b' }}>
            TOTAL ROAD DISTANCE
          </p>
          <h2 style={{ margin: 0, color: '#1d4ed8' }}>
            {routeData.distance} km
          </h2>
        </div>

        <div style={{
          padding: '15px',
          background: '#f0fdf4',
          borderRadius: '10px'
        }}>
          <p style={{ margin: '0 0 5px', color: '#64748b' }}>
            ESTIMATED DRIVING TIME
          </p>
          <h2 style={{ margin: 0, color: '#15803d' }}>
            {routeData.duration >= 60
              ? `${Math.floor(routeData.duration / 60)} hr ${routeData.duration % 60} min`
              : `${routeData.duration} min`}
          </h2>
        </div>

      </div>

      {/* ROAD ROUTE MAP */}
      <MapContainer
        center={routeData.sourceCoordinates}
        zoom={7}
        scrollWheelZoom={true}
        style={{
          height: '430px',
          width: '100%',
          borderRadius: '12px',
          border: '1px solid #dbe2ea'
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitMapBounds points={routeData.routeCoordinates} />

        {/* PICKUP MARKER */}
        <Marker position={routeData.sourceCoordinates}>
          <Popup>
            <strong>Pickup Location</strong>
            <br />
            {source}
          </Popup>
        </Marker>

        {/* DESTINATION MARKER */}
        <Marker position={routeData.destinationCoordinates}>
          <Popup>
            <strong>Delivery Destination</strong>
            <br />
            {destination}
          </Popup>
        </Marker>

        {/* ACTUAL ROAD ROUTE */}
        <Polyline
          positions={routeData.routeCoordinates}
          pathOptions={{
            color: '#2563eb',
            weight: 6,
            opacity: 0.85
          }}
        />

      </MapContainer>

      <p style={{
        color: '#64748b',
        fontSize: '12px',
        marginTop: '10px'
      }}>
        Route and estimated driving time are provided by OSRM.
        Actual travel time may vary depending on traffic and road conditions.
      </p>

    </div>
  )
}

export default ShipmentMap
