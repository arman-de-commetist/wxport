import React from "react";
import { Marker } from "react-native-maps";

export default function MapMarker({ coords, title, description }) {
  return (
    <Marker
      coordinate={coords}
      title={title}
      description={description}
    />
  );
}
