import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import type { ReactNode } from 'react';

interface SceneProps {
    children: ReactNode;
}

export const Scene = ({ children }: SceneProps) => {
    return (
        <Canvas
            camera={{ position: [0, 0, 5], fov: 50 }}
            style={{ width: '100%', height: '100%' }}
        >
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <Environment preset="city" />
            {children}
            <OrbitControls makeDefault />
        </Canvas>
    );
};
