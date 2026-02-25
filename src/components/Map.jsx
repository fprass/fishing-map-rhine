import React, {useState, useEffect} from "react";
import { MapContainer, TileLayer, Marker, useMap, Popup } from "react-leaflet";
import { GeoJSON } from "react-leaflet";
import zonenDaten from '../data/rhein_zonen.json'

export default function Map(){

    const [userPos, setUserPos] = useState(null);

    useEffect (() => {
        //darf ich GPS nutzen?
        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                //Wenn dann geliefert werden dann speichern
                // latitude Breitengrad (norden süden)
                // longitude Längengrad (Längengrad)
                const {latitude, longitude} = position.coords;
                setUserPos([latitude, longitude]) //useState oben füllen mit gespeicherten Daten
            },
            (error) => console.error("Fehler, bitte aktiviere den Standort", error),
            { enableHighAccuracy: true} //Standort anfrage
        );

        // GPS ausschalten wenn Seite geschlossenw wird
        return () => navigator.geolocation.clearWatch(watchId)
    }, []);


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
                {userPos && ( //if not null
                    <Marker position={userPos}>
                        <Popup>Hier stehst du mit deiner Angel!</Popup>
                    </Marker>
                )}
            </MapContainer>
    );
}