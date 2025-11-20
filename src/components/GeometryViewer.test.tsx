import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { GeometryViewer } from './GeometryViewer';

// Mock Three.js components since we can't easily test WebGL in jsdom
vi.mock('@react-three/fiber', () => ({
    Canvas: ({ children }: { children: React.ReactNode }) => <div data-testid="canvas">{children}</div>,
}));

vi.mock('@react-three/drei', () => ({
    OrbitControls: () => <div data-testid="orbit-controls" />,
    Environment: () => <div data-testid="environment" />,
    Box: (props: any) => <div data-testid="box-geometry">{props.children}</div>,
    Sphere: (props: any) => <div data-testid="sphere-geometry">{props.children}</div>,
    Cone: (props: any) => <div data-testid="cone-geometry">{props.children}</div>,
    Torus: (props: any) => <div data-testid="torus-geometry">{props.children}</div>,
}));

describe('GeometryViewer', () => {
    it('renders the title', () => {
        render(<GeometryViewer />);
        expect(screen.getByText('3D Geometry Viewer')).toBeInTheDocument();
    });

    it('renders the canvas', () => {
        render(<GeometryViewer />);
        expect(screen.getByTestId('canvas')).toBeInTheDocument();
    });

    it('renders Box by default', () => {
        render(<GeometryViewer />);
        expect(screen.getByTestId('box-geometry')).toBeInTheDocument();
    });

    it('switches to Sphere when Sphere button is clicked', () => {
        render(<GeometryViewer />);
        const sphereButton = screen.getByText('Sphere');
        fireEvent.click(sphereButton);
        expect(screen.getByTestId('sphere-geometry')).toBeInTheDocument();
        expect(screen.queryByTestId('box-geometry')).not.toBeInTheDocument();
    });

    it('switches to Cone when Cone button is clicked', () => {
        render(<GeometryViewer />);
        const coneButton = screen.getByText('Cone');
        fireEvent.click(coneButton);
        expect(screen.getByTestId('cone-geometry')).toBeInTheDocument();
    });

    it('switches to Torus when Torus button is clicked', () => {
        render(<GeometryViewer />);
        const torusButton = screen.getByText('Torus');
        fireEvent.click(torusButton);
        expect(screen.getByTestId('torus-geometry')).toBeInTheDocument();
    });

    it('updates active class on buttons', () => {
        render(<GeometryViewer />);
        const boxButton = screen.getByText('Cube');
        const sphereButton = screen.getByText('Sphere');

        expect(boxButton).toHaveClass('active');
        expect(sphereButton).not.toHaveClass('active');

        fireEvent.click(sphereButton);

        expect(boxButton).not.toHaveClass('active');
        expect(sphereButton).toHaveClass('active');
    });
});
