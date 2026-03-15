import React, {useState, useEffect} from "react";
import { MapContainer, TileLayer, Marker, useMap, Popup } from "react-leaflet";
import { GeoJSON } from "react-leaflet";
import zonenDaten from '../data/rhein_zonen.json'

export default function Map(){

    const [userPos, setUserPos] = useState(null);
    const [isInsideRestrictedZone, setIsInsideRestrictedZone] = useState(false);

    useEffect (() => {
        //darf ich GPS nutzen?
        const watchId = navigator.geolocation.watchPosition(
            (position) => {
                //Wenn dann geliefert werden dann speichern
                // latitude Breitengrad (norden süden)
                // longitude Längengrad (Längengrad)
                const {latitude, longitude} = position.coords;
                let currentLocattion = [latitude, longitude] 
                setUserPos(currentLocattion) //useState oben füllen mit gespeicherten Daten
                let polygonCoordinates = zonenDaten.features[0].geometry.coordinates[0]
                setIsInsideRestrictedZone(isInsideZone(currentLocattion, polygonCoordinates))
            },
            (error) => console.error("Fehler, bitte aktiviere den Standort", error),
            { enableHighAccuracy: true} //Standort anfrage
        );

        // GPS ausschalten wenn Seite geschlossenw wird
        return () => navigator.geolocation.clearWatch(watchId)
    }, []);


    function isInsideZone(point, polygon){
        let isInside = false;

        for(let i = 0; i < polygon.length; i++){
            let j = (i +1) % polygon.length;

            let xi = polygon[i][0];
            let yi = polygon[i][1];

            let xj = polygon[j][0];
            let yj = polygon[j][1];

            if ((yi > point[0]) !== (yj > point[0]) && point[1] < ((xj - xi) * (point[0] - yi)) / (yj - yi) + xi) {
            isInside = !isInside;
            }
        }
        return isInside;
    }

    const userIcon = L.divIcon({
        html: `
        <div class='flex items-center justify-center'>
            <div class='absolute w-10 h-10 bg-blue-500 rounded-full animate-ping opacity-20'></div>
            <div class='absolute w-6 h-6 bg-blue-500 rounded-full animate-pulse opacity-40'></div>

            <div class='relative bg-white w-8 h-8 flex items-center justify-center rounded-full border-2 border-blue-600 shadow-xl text-sm'>
            🎣
            </div>
        </div>
        `,
        className: '',
        iconSize: [40, 40],
        iconAnchor: [20, 20],
    });


    const zoneStyle = {
        fillColor: '#ff0000',
        fillOpacity: 0.4,
        color: 'red',
        weight: 2
    }

    const RHEIN_CENTER = [51.45, 7.1];
    const DEFAULT_ZOOM = 12;

    return(
        <div className={`relative h-full w-full justify-items-center ${isInsideRestrictedZone == true ? 'border-4 border-red-500' :'' }`}>
            {isInsideRestrictedZone && (
               <div className='absolute w-1/4 top-6 m-auto p-3 z-[1000] bg-red-500 rounded-xl shadow-lg text-center text-white'>
                    <h1>Sie befinden sich in der Zone. Hier dürfen Sie nicht angeln!</h1>
               </div> 
            )}
            <MapContainer center={RHEIN_CENTER} zoom={DEFAULT_ZOOM}>
                <TileLayer uattribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png">
                </TileLayer>
                <GeoJSON data={zonenDaten} style={zoneStyle}></GeoJSON>
                {userPos && ( //if not null
                    <Marker 
                    position={userPos}
                    icon={userIcon}
                    >
                        <Popup>Petri Heil! Hier stehst du mit deiner Angel!</Popup>
                    </Marker>
                )}
            </MapContainer>
        </div>
    );
}