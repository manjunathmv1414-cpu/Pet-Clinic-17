import React, { useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

const ClinicMarkerAndWindow: React.FC = () => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.coordinates}
        onClick={handleMarkerClick}
        title={CLINIC_INFO.fullName}
      >
        <Pin
          background="#173F35"
          borderColor="#FAF7EF"
          glyphColor="#F2B9A5"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#252C2A] font-sans">
            <p className="text-sm font-bold text-[#173F35] leading-snug">
              {CLINIC_INFO.fullName}
            </p>
            <p className="text-xs text-[#252C2A]/80 mt-1">
              {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
            </p>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-xs font-semibold text-[#173F35] underline"
            >
              Get Directions →
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MapLoadingGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isLoaded = useApiIsLoaded();
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full bg-[#C7E8D5]/30 flex flex-col items-center justify-center p-8 text-center">
        <MapPin className="w-8 h-8 text-[#173F35] mb-3" />
        <p className="text-base font-semibold text-[#173F35]">{CLINIC_INFO.fullName}</p>
        <p className="text-sm text-[#252C2A]/80 mt-1">
          {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173F35] text-[#FAF7EF] text-xs font-semibold"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Open in Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {!isLoaded && (
        <div className="absolute inset-0 z-10 bg-[#E9E4D8] flex items-center justify-center text-sm text-[#173F35]/70">
          Loading interactive clinic map…
        </div>
      )}
      {children}
    </div>
  );
};

export const ClinicMap: React.FC<{ heightClass?: string }> = ({
  heightClass = 'h-[420px] lg:h-[460px]',
}) => {
  if (!MAPS_API_KEY) {
    return (
      <div
        className={`w-full ${heightClass} rounded-3xl overflow-hidden border border-[#173F35]/15 bg-gradient-to-br from-[#C7E8D5]/45 to-[#FAF7EF] flex flex-col items-center justify-center p-8 text-center`}
      >
        <div className="w-12 h-12 rounded-full bg-[#173F35] text-[#F2B9A5] flex items-center justify-center mb-4">
          <MapPin className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-[#173F35]">{CLINIC_INFO.fullName}</h3>
        <p className="text-sm text-[#252C2A]/80 mt-1">
          {CLINIC_INFO.addressLine1} · {CLINIC_INFO.addressLine2}
        </p>
        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#173F35] text-[#FAF7EF] text-sm font-semibold hover:bg-[#1f5145] transition-colors"
        >
          <Navigation className="w-4 h-4" />
          <span>Directions via Google Maps</span>
        </a>
      </div>
    );
  }

  return (
    <div
      className={`w-full ${heightClass} rounded-3xl overflow-hidden border border-[#173F35]/15 bg-[#E9E4D8]`}
    >
      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['marker']}
        language="en"
        region="US"
      >
        <MapLoadingGuard>
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={CLINIC_INFO.coordinates}
            defaultZoom={15}
            gestureHandling="cooperative"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            className="w-full h-full"
          >
            <ClinicMarkerAndWindow />
          </GoogleMap>
        </MapLoadingGuard>
      </APIProvider>
    </div>
  );
};
