import Leaflet from 'leaflet'
import MatchMedia from '@/constants/MatchMedia'
import pxToRem from '@/utils/pxToRem'
import getAttrNameFromSelector from '@/utils/getAttrNameFromSelector'
import type { IMapPoints } from '@/components/Map/types'
import markerIcon from '@/assets/icons/map-mark.svg'

const rootSelector = '[data-js-map]'

interface MapConfig {
  layer: {
    src: string
    accessToken?: string
    attribution: string
  }
  view: {
    latlng: Leaflet.LatLngExpression
    zoom: number
  }
  points?: IMapPoints[]
}

type TBreakPoint = 'mobile' | 'desktop'
interface ContainerSize {
  width: string | number
  height: string | number
}

interface MapOptions extends Leaflet.TileLayerOptions {
  accessToken?: string
}

class Map {
  rootElement: HTMLElement
  config!: MapConfig
  map: Leaflet.Map | null = null
  markers: Record<string | number, Leaflet.Marker> = {}

  selectors = {
    root: rootSelector,
  }

  rootContainerBreakPoint: Record<TBreakPoint, ContainerSize> = {
    mobile: {
      width: '100%',
      height: 200,
    },
    desktop: {
      width: 310,
      height: 320,
    },
  }

  // markerSrc = '/src/assets/icons/map-mark.svg'
  markerSrc = markerIcon

  constructor(rootElement: HTMLElement) {
    this.rootElement = rootElement

    const attrName = getAttrNameFromSelector(this.selectors.root)
    const rawConfig = this.rootElement.getAttribute(attrName)

    if (rawConfig) {
      this.config = JSON.parse(rawConfig)
      this.init()
    }
  }

  addLayerToMap(): void {
    if (!this.map) return

    const { src, accessToken, attribution } = this.config.layer
    const options: MapOptions = {
      attribution,
      accessToken,
      maxZoom: 15,
    }

    Leaflet.tileLayer(src, options).addTo(this.map)
  }

  setMapView(): void {
    if (!this.map) return

    const { latlng, zoom } = this.config.view

    this.map.setView(latlng, zoom)
  }

  createMarkerIcon(): Leaflet.Icon {
    return Leaflet.icon({
      iconUrl: this.markerSrc,
      iconSize: [40, 56],
      iconAnchor: [22, 52],
      popupAnchor: [-1, -56],
    })
  }

  addMarker({
    id,
    geocode,
    title: popupTitle,
    timetable: popupText,
  }: Omit<IMapPoints, 'address'>): Leaflet.Marker | null {
    if (!this.map) return null

    const customIcon = this.createMarkerIcon()

    const marker = Leaflet.marker(geocode, { icon: customIcon }).addTo(this.map)
    if (popupTitle || popupText) {
      marker.bindPopup(
        `<p><span class="l-map__popup-title">${popupTitle ?? ''}</span><br /><span class="l-map__popup-subtitle">${popupText ?? ''}</span></p>`
      )
    }
    this.markers[id] = marker
    return marker
  }

  init(): void {
    this.setInitialContainerSize()

    this.map = Leaflet.map(this.rootElement)

    this.addLayerToMap()
    this.setMapView()

    if (this.config.points) {
      this.config.points.forEach(({ id, title, geocode, timetable }) => {
        this.addMarker({ id, geocode, title, timetable })
      })
    }

    this.bindEvents()
  }

  updateContainer(height: string | number, width: string | number): void {
    const styleWidth =
      typeof width === 'string' ? width : `${pxToRem(width)}rem`
    const styleHeight =
      typeof height === 'string' ? height : `${pxToRem(height)}rem`

    this.rootElement.style.height = styleHeight
    this.rootElement.style.width = styleWidth
  }

  getCurrentBreakpoint(): string {
    const viewportWidth = pxToRem(window.innerWidth)

    const bpSequence = Object.entries(MatchMedia)
      .map(([bpName, mediaQuery]) => {
        const getNumRegex = /\d+(\.\d+)?/
        const match = mediaQuery.media.match(getNumRegex)
        const bpValue = match ? match[0] : '0'

        return { bpName, bpValue: parseFloat(bpValue) }
      })
      .sort((a, b) => a.bpValue - b.bpValue)

    for (const bp of bpSequence) {
      if (viewportWidth <= bp.bpValue) {
        return bp.bpName
      }
    }

    return 'desktop'
  }

  setInitialContainerSize(): void {
    const currentBp =
      this.getCurrentBreakpoint() as keyof typeof this.rootContainerBreakPoint

    if (Object.hasOwn(this.rootContainerBreakPoint, currentBp)) {
      this.updateContainer(
        this.rootContainerBreakPoint[currentBp].height,
        this.rootContainerBreakPoint[currentBp].width
      )
    }
  }

  onMobileMatchMediaChange = (event: MediaQueryListEvent): void => {
    const target = event.matches
      ? this.rootContainerBreakPoint.mobile
      : this.rootContainerBreakPoint.desktop

    this.updateContainer(target.height, target.width)
  }

  setViewToMarker = (event: Event): void => {
    const customEvent = event as CustomEvent<{ markerId: string | number }>
    const { markerId } = customEvent.detail

    const marker = this.markers[markerId]

    if (marker && this.map) {
      this.map.panTo(marker.getLatLng())
      marker.openPopup()
    } else {
      alert(`Маркер с ID ${markerId} не найден.`)
    }
  }

  bindEvents(): void {
    MatchMedia.mobile.addEventListener('change', this.onMobileMatchMediaChange)
    document.addEventListener('setViewToMarker', this.setViewToMarker)
  }
}

class MapCollection {
  constructor() {
    this.init()
  }

  init(): void {
    document.querySelectorAll<HTMLElement>(rootSelector).forEach((element) => {
      new Map(element)
    })
  }
}

export default MapCollection
