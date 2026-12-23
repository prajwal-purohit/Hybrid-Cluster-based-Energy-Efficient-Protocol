import { simulate, type Settings } from './experiment'
self.onmessage = ({ data }: MessageEvent<Settings>) =>
  self.postMessage(simulate(data))
