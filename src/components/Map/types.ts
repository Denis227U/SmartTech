export interface IMapPoints {
  id: string
  title: string
  address: string
  geocode: [number, number]
  timetable: string
}

export interface IMapView {
  latlng: [number, number]
  zoom: number
}

export interface MapProps {
  className?: string
  view: IMapView
  points?: IMapPoints[]
  ariaLabel?: string
}
