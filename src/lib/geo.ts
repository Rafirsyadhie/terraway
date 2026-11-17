export type LatLng = [lat: number, lng: number];

/** 8.65, 119.58 -> "8°39′S 119°35′E" (degrees and whole minutes, like a survey label). */
export function formatCoords([lat, lng]: LatLng): string {
  const part = (value: number, pos: string, neg: string) => {
    const abs = Math.abs(value);
    let deg = Math.floor(abs);
    let min = Math.round((abs - deg) * 60);
    if (min === 60) {
      deg += 1;
      min = 0;
    }
    return `${deg}°${String(min).padStart(2, '0')}′${value < 0 ? neg : pos}`;
  };
  return `${part(lat, 'N', 'S')} ${part(lng, 'E', 'W')}`;
}

/** Spoken form for screen readers: "8 degrees 39 minutes south, 119 degrees 35 minutes east". */
export function speakCoords([lat, lng]: LatLng): string {
  const part = (value: number, pos: string, neg: string) => {
    const abs = Math.abs(value);
    const deg = Math.floor(abs);
    const min = Math.round((abs - deg) * 60);
    return `${deg} degrees ${min} minutes ${value < 0 ? neg : pos}`;
  };
  return `${part(lat, 'north', 'south')}, ${part(lng, 'east', 'west')}`;
}
