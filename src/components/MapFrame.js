import React from 'react';
import { MapPin } from 'lucide-react';
import { SITE } from '../data/site';

/**
 * Google Maps embed set in a recessed frame. The address and a link sit behind
 * the iframe, so a visitor still has the way there if the map fails to load.
 */
const MapFrame = ({ isEn, className = '' }) => (
  <div className={`relative rounded-[2rem] overflow-hidden bg-lining shadow-[inset_0_6px_18px_rgba(19,36,28,0.25)] ${className}`}>
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
      <MapPin className="w-8 h-8 text-shell" aria-hidden="true" />
      <p className="text-ink max-w-[30ch]">{SITE.address}</p>
      <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="link">
        {isEn ? 'Open in Google Maps' : "Google Haritalar'da aç"}
      </a>
    </div>
    <iframe
      title={isEn ? 'SAN Optik on the map' : 'SAN Optik harita konumu'}
      src={SITE.mapsEmbed}
      className="absolute inset-0 w-full h-full"
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  </div>
);

export default MapFrame;
