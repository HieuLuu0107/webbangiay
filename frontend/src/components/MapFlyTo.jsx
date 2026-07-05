import { useMap } from "react-leaflet";
import { useEffect } from "react";

function MapFlyTo({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 16, {
        duration: 1.2, // animation giống Shopee
      });
    }
  }, [position]);

  return null;
}
export default MapFlyTo;
