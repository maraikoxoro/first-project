import React from 'react'
import { Planet } from '../components/Planet';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, Lightformer } from '@react-three/drei';
import { useMediaQuery } from 'react-responsive';
import AnimatedHeaderSection from '../components/AnimatedHeaderSection';
import AnimatedLogo from '../components/AnimatedLogo';

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  
      const text= `Purposeful design creating motion with meaning. 
      Hack your Design and narrate it through animation. 
      Click and love your design.`;
  
  return (
    <section id='home' className='relative flex flex-col justify-end min-h-screen shadow-md'>
        <AnimatedHeaderSection 
          subTitle={"Front-End Web Developer"}
          title={"Bijay Rai"}
          text={text}
          textColor={"text-black"}
        />
        <AnimatedLogo className='absolute -top-4 left-10 md:w-[200px] md:h-[200px] lg:w-[300px] lg:h-[300px]'  strokeColor="#000000"
  fillColor="#000000"
  repeat={-1}
  repeatDelay={1}
  yoyo={true}/>
        <figure
        className='absolute inset-0 -z-50'
        style = {{width: "100vw", height: "100vh"}}>
          <Canvas shadows camera = {{position: [0,0,-10], fov: 17.5, near: 1, far: 20}}>
            <ambientLight intensity={0.7} />
            <Float speed={1} rotationIntensity={10} floatIntensity={10}>
              <Planet scale={isMobile ? 0.3 : 1} />
            </Float>
            <Environment resolution={256}>
              <group rotation = {[-Math.PI / 3, 4, 1]}>
                <Lightformer 
                form={"circle"}
                intensity={2}
                position={[0, 5, -9]}
                scale={10}
                />
                  <Lightformer 
                form={"circle"}
                intensity={2}
                position={[0, 3, 1]}
                scale={10}
                />
                  <Lightformer 
                form={"circle"}
                intensity={2}
                position={[-5, -1, -1]}
                scale={16}
                />  <Lightformer 
                form={"circle"}
                intensity={9}
                position={[10, 1, 0]}
                scale={10}
                />
              </group>
            </Environment>
          </Canvas>
        </figure>
    </section>
  )
}

export default Hero
