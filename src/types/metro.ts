export interface ParsedMetroData {
  css: string;
  html: string;
  javascript: string;
  metroData: any;
  connections: any;
}

export interface MetroStationData {
  [key: string]: {
    name: string;
    lines: string[];
    isDMRC?: boolean;
  };
}

export interface MetroConnectionData {
  [key: string]: {
    [key: string]: string[];
  };
}

export interface MetroRoute {
  path: string[];
  fare: number;
  time: number;
  interchanges: string[];
}