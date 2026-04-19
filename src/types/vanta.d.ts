declare module "vanta/dist/vanta.halo.min" {
  interface VantaEffect {
    destroy?: () => void;
    resize?: () => void;
  }

  export interface HaloOptions {
    el: HTMLElement;
    THREE: unknown;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    baseColor?: number;
    backgroundColor?: number;
    amplitudeFactor?: number;
    size?: number;
  }

  const initHalo: (options: HaloOptions) => VantaEffect;
  export default initHalo;
}
