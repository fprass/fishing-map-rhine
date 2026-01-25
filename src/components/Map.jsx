import { MapContainer, TileLayer } from "react-leaflet";

export default function Map(){


    const RHEIN_CENTER = [51.45, 7.1];
    const DEFAULT_ZOOM = 12;

    return(
            <MapContainer className="h-full w-full" center={RHEIN_CENTER} zoom={DEFAULT_ZOOM}>
                <TileLayer uattribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png">
                </TileLayer>
            </MapContainer>
    );
}