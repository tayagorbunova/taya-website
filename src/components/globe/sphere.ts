export type LonLat = [lon: number, lat: number];

export type Vector = { x: number; y: number; z: number };

export type Pose = { lon: number; lat: number };

const RADIANS = Math.PI / 180;

export function vectorOf([lon, lat]: LonLat): Vector {
  const out = Math.cos(lat * RADIANS);

  return {
    x: out * Math.sin(lon * RADIANS),
    y: Math.sin(lat * RADIANS),
    z: out * Math.cos(lon * RADIANS),
  };
}

export function viewFrom(pose: Pose) {
  const sinLon = Math.sin(pose.lon * RADIANS);
  const cosLon = Math.cos(pose.lon * RADIANS);
  const sinLat = Math.sin(pose.lat * RADIANS);
  const cosLat = Math.cos(pose.lat * RADIANS);

  return ({ x, y, z }: Vector): Vector => {
    const towards = x * sinLon + z * cosLon;

    return {
      x: x * cosLon - z * sinLon,
      y: y * cosLat - towards * sinLat,
      z: y * sinLat + towards * cosLat,
    };
  };
}
