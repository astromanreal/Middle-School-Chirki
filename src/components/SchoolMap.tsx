import {useEffect, useState} from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {SCHOOL_INFO} from '../data/schoolData';

type PinKey = 'primary' | 'udise';
type MapViewMode = 'hybrid' | 'roadmap';

function MapCameraController({
  lat,
  lng,
  zoom,
}: {
  lat: number;
  lng: number;
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo({lat, lng});
    map.setZoom(zoom);
  }, [map, lat, lng, zoom]);

  return null;
}

export function SchoolMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [selectedPin, setSelectedPin] = useState<PinKey>('primary');
  const [infoOpen, setInfoOpen] = useState<boolean>(true);
  const [mapTypeId, setMapTypeId] = useState<MapViewMode>('hybrid');

  const activeCoords =
    selectedPin === 'primary'
      ? SCHOOL_INFO.coordinates.primary
      : SCHOOL_INFO.coordinates.udise;

  if (!apiKey) {
    return (
      <div className="flex h-[420px] flex-col items-center justify-center rounded-sm border border-[#E3DBCD] bg-[#F2EDE4] p-8 text-center">
        <MapPin className="h-8 w-8 text-[#0F2744]" aria-hidden="true" />
        <p className="mt-3 font-serif text-lg font-semibold text-[#0F2744]">
          Interactive map unavailable in this environment
        </p>
        <p className="mt-1 max-w-md text-sm text-[#485466]">
          View Government Middle School Chirki directly on Google Maps using coordinates{' '}
          <span className="font-mono tabular-nums">
            {SCHOOL_INFO.coordinates.primary.lat}, {SCHOOL_INFO.coordinates.primary.lng}
          </span>
          .
        </p>
        <a
          href={SCHOOL_INFO.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-sm bg-[#0F2744] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#17365D] transition-colors"
        >
          <span>Open Google Maps</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-sm border border-[#E3DBCD] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#E3DBCD] bg-[#FAF8F4] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-sm bg-[#EBE5DA] p-1">
          <button
            type="button"
            onClick={() => {
              setSelectedPin('primary');
              setInfoOpen(true);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPin === 'primary'
                ? 'bg-white text-[#0F2744] shadow-xs'
                : 'text-[#485466] hover:text-[#0F2744]'
            }`}
          >
            School Campus
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedPin('udise');
              setInfoOpen(true);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedPin === 'udise'
                ? 'bg-white text-[#0F2744] shadow-xs'
                : 'text-[#485466] hover:text-[#0F2744]'
            }`}
          >
            UDISE+ Geo-Tag
          </button>
        </div>

        <div className="flex items-center gap-1 rounded-sm bg-[#EBE5DA] p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMapTypeId('hybrid')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mapTypeId === 'hybrid'
                ? 'bg-white text-[#0F2744] shadow-xs'
                : 'text-[#485466] hover:text-[#0F2744]'
            }`}
          >
            Satellite
          </button>
          <button
            type="button"
            onClick={() => setMapTypeId('roadmap')}
            className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mapTypeId === 'roadmap'
                ? 'bg-white text-[#0F2744] shadow-xs'
                : 'text-[#485466] hover:text-[#0F2744]'
            }`}
          >
            Map View
          </button>
        </div>
      </div>

      <div className="relative h-[440px] w-full">
        <APIProvider apiKey={apiKey} language="en" region="IN">
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            defaultCenter={{
              lat: SCHOOL_INFO.coordinates.primary.lat,
              lng: SCHOOL_INFO.coordinates.primary.lng,
            }}
            defaultZoom={16}
            mapTypeId={mapTypeId}
            gestureHandling="cooperative"
            disableDefaultUI={false}
            streetViewControl={false}
            mapTypeControl={false}
            className="h-full w-full"
          >
            <MapCameraController
              lat={activeCoords.lat}
              lng={activeCoords.lng}
              zoom={selectedPin === 'primary' ? 16 : 15}
            />

            <AdvancedMarker
              position={{
                lat: SCHOOL_INFO.coordinates.primary.lat,
                lng: SCHOOL_INFO.coordinates.primary.lng,
              }}
              title="Government Middle School Chirki"
              onClick={() => {
                setSelectedPin('primary');
                setInfoOpen(true);
              }}
            >
              <Pin background="#0F2744" borderColor="#C88A1E" glyphColor="#F8ECD1" scale={1.15} />
            </AdvancedMarker>

            <AdvancedMarker
              position={{
                lat: SCHOOL_INFO.coordinates.udise.lat,
                lng: SCHOOL_INFO.coordinates.udise.lng,
              }}
              title="UDISE+ Geo-Tag Reference"
              onClick={() => {
                setSelectedPin('udise');
                setInfoOpen(true);
              }}
            >
              <Pin background="#C88A1E" borderColor="#0F2744" glyphColor="#09192D" scale={0.95} />
            </AdvancedMarker>

            {infoOpen && (
              <InfoWindow
                position={{lat: activeCoords.lat, lng: activeCoords.lng}}
                onCloseClick={() => setInfoOpen(false)}
                pixelOffset={[0, -34]}
              >
                <div className="max-w-[230px] p-1 font-sans text-[#142236]">
                  <p className="font-serif text-sm font-semibold text-[#0F2744]">
                    {selectedPin === 'primary'
                      ? SCHOOL_INFO.name
                      : 'UDISE+ Geo-Tag Reference'}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-[#485466]">
                    {selectedPin === 'primary'
                      ? 'Chirki, Pirtand Block, Giridih, Jharkhand 825108'
                      : 'Official UDISE+ portal coordinate entry for UDISE 20061000101'}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#647082] tabular-nums">
                    {activeCoords.lat}, {activeCoords.lng}
                  </p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </APIProvider>
      </div>
    </div>
  );
}
