'use client'
import React, { useEffect, useRef } from 'react';

const GoogleMap = () => {
  const mapRef = useRef(null);

  useEffect(() => {
    // Initialize the map
    function initMap() {
      if (!mapRef.current) return;
      const map = new window.google.maps.Map(mapRef.current, {
        center: { lat: 23.746466, lng: 90.375790 }, 
        zoom: 14,
        styles: [
          {
            featureType: 'all',
            elementType: 'all',
            stylers: [{ hue: '#000080' }, { saturation: -70 }],
          },
        ],
      });

      new window.google.maps.Marker({
        position: { lat: 23.746466, lng: 90.375790 },
        map: map,
        title: 'Level-4, Keari Plaza, Sat Masjid Road, Dhanmondi-15, Dhaka-1209',
      });
    }

    // Load Google Maps API script
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?callback=initMap`;
    script.async = true;
    document.body.appendChild(script);

    // Clean up function to remove the script tag when the component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return <div className="w-full h-96" ref={mapRef}></div>;
};

export default GoogleMap;
