import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'

export const Effects = () => {
  return (
    <EffectComposer disableNormalPass>
      <Bloom 
        luminanceThreshold={1}
        intensity={1.5} 
      />
      <Vignette eskil={false} offset={0.1} darkness={0.5} />
    </EffectComposer>
  )
}
