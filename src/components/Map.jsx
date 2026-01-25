import { MapContainer, TileLayer } from "react-leaflet";
import { GeoJSON } from "react-leaflet";
import zonenDaten from '../data/rhein_zonen.json'

export default function Map(){


    const zoneStyle = {
        fillColor: '#ff0000',
        fillOpacity: 0.4,
        color: 'red',
        weight: 2
    }

    const RHEIN_CENTER = [51.45, 7.1];
    const DEFAULT_ZOOM = 12;

    return(
            <MapContainer className="h-full w-full" center={RHEIN_CENTER} zoom={DEFAULT_ZOOM}>
                <TileLayer uattribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png">
                </TileLayer>
                <GeoJSON data={zonenDaten} style={zoneStyle}></GeoJSON>
            </MapContainer>
    );
}