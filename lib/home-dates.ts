export interface HomeDates {
  homeFrom: string;
  homeTo: string;
}

export function normalizeHomeDates({ homeFrom, homeTo }: HomeDates): HomeDates {
  return { homeFrom, homeTo: homeTo < homeFrom ? homeFrom : homeTo };
}
