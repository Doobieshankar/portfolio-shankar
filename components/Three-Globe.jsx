"use client";

import React from "react";
import { useEffect, useRef, useState } from "react";

// Imported statically so the ref works; GlobeClient keeps this file off the server.
import Globe from "react-globe.gl";

const ThreeGlobe = () => {
  const parentRef = useRef(null);
  const globeRef = useRef(null);
  const [size, setSize] = useState({ width: 300, height: 300 });

  useEffect(() => {
    const globe = globeRef.current;
    globe.pointOfView({ lat: 15, lng: 77.6, altitude: 2 });
    const controls = globe.controls();
    // Zoom with wheel / pinch; the controls swallow the event so the page doesn't zoom or scroll.
    controls.enableZoom = true;
    controls.zoomSpeed = 0.6;
    controls.minDistance = 130; // globe radius is 100
    controls.maxDistance = 450;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.4;
  }, []);

  useEffect(() => {
    if (!parentRef.current) return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width } = entry.contentRect;
        setSize({
          width: Math.min(width, 480),
          height: Math.min(width, 480),
        });
      }
    });

    resizeObserver.observe(parentRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <div ref={parentRef} className="w-full flex justify-center">
      <Globe
        width={size.width}
        height={size.height}
        backgroundColor="rgba(0, 0, 0, 0)"
        backgroundImageOpacity={0.5}
        showAtmosphere
        atmosphereColor="#6ee7b7"
        ref={globeRef}
        showGraticules
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
        /* globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg" */
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        labelsData={[
          {
            lat: 12.9716,
            lng: 77.5946,
            text: "Bengaluru",
            color: "white",
            size: 18,
          },
        ]}
      />
    </div>
  );
};

export default ThreeGlobe;
