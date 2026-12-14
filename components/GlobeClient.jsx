"use client";

import dynamic from "next/dynamic";

const GlobeClient = dynamic(() => import("./Three-Globe"), { ssr: false });

export default GlobeClient;
