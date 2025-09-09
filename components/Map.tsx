import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { Loader } from "@googlemaps/js-api-loader";

const Map = () => {
  const router = useRouter();
  useEffect(() => {
    if (typeof window != undefined) {
      const loader = new Loader({
        apiKey: process.env.GOOLGE_MAPS_API_KEY as string,
        version: "weekly",
      });
      loader.load().then(() => {
        const mapDiv = document.getElementById("map") as HTMLElement;
        if (!mapDiv) return;
        const map = new google.maps.Map(mapDiv, {
          center: {
            lat: 42.130378,
            lng: 6.910143,
          },
          zoom: 4.5,
          mapId: "2396f4c5f5fe8289",
        });
        // Markers
        new google.maps.Marker({
          position: { lat: 48.8720354, lng: 2.3265415 },
          icon: "/img/marker.png",
          map: map,
        });
        new google.maps.Marker({
          position: { lat: 35.7665937, lng: 10.8204407 },
          icon: "/img/marker.png",
          map: map,
        });
        new google.maps.Marker({
          position: { lat: 36.8213728, lng: 10.1773475 },
          icon: "/img/marker.png",
          map: map,
        });
      });
    }
  }, [router.pathname]);

  return <div id="map" style={{ height: "100%" }}></div>;
};
export default Map;
