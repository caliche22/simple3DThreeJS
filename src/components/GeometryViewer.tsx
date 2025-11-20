import { useState } from 'react';
import { Scene } from './Scene';
import { Box, Sphere, Cone, Torus } from '@react-three/drei';

type GeometryType = 'box' | 'sphere' | 'cone' | 'torus';

export const GeometryViewer = () => {
    const [geometry, setGeometry] = useState<GeometryType>('box');

    const renderGeometry = () => {
        switch (geometry) {
            case 'box':
                return <Box args={[1, 1, 1]}><meshStandardMaterial color="#6366f1" /></Box>;
            case 'sphere':
                return <Sphere args={[0.7, 32, 32]}><meshStandardMaterial color="#ec4899" /></Sphere>;
            case 'cone':
                return <Cone args={[0.7, 1.5, 32]}><meshStandardMaterial color="#10b981" /></Cone>;
            case 'torus':
                return <Torus args={[0.6, 0.2, 16, 100]}><meshStandardMaterial color="#f59e0b" /></Torus>;
        }
    };

    return (
        <div className="viewer-container">
            <div className="canvas-container">
                <Scene>
                    {renderGeometry()}
                </Scene>
            </div>

            <div className="controls">
                <h2>3D Geometry Viewer</h2>
                <div className="button-group">
                    <button
                        className={geometry === 'box' ? 'active' : ''}
                        onClick={() => setGeometry('box')}
                    >
                        Cube
                    </button>
                    <button
                        className={geometry === 'sphere' ? 'active' : ''}
                        onClick={() => setGeometry('sphere')}
                    >
                        Sphere
                    </button>
                    <button
                        className={geometry === 'cone' ? 'active' : ''}
                        onClick={() => setGeometry('cone')}
                    >
                        Cone
                    </button>
                    <button
                        className={geometry === 'torus' ? 'active' : ''}
                        onClick={() => setGeometry('torus')}
                    >
                        Torus
                    </button>
                </div>
            </div>
        </div>
    );
};
