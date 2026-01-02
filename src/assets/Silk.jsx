import { Canvas, useFrame } from '@react-three/fiber';
import { useRef, useMemo, memo } from 'react';
import { Color } from 'three';

// 1. Helper: kept simple
const hexToNormalizedRGB = hex => {
  hex = hex.replace('#', '');
  return [
    parseInt(hex.slice(0, 2), 16) / 255,
    parseInt(hex.slice(2, 4), 16) / 255,
    parseInt(hex.slice(4, 6), 16) / 255
  ];
};

// 2. SHADER OPTIMIZATION: Added 'precision mediump float' to reduce GPU load on mobile
const vertexShader = `
precision mediump float;
varying vec2 vUv;

void main() {
  vUv = uv;
  // Draw a fullscreen triangle strip (more efficient than projection matrix for backgrounds)
  gl_Position = vec4(position, 1.0);
}
`;

const fragmentShader = `
precision mediump float;
varying vec2 vUv;

uniform float uTime;
uniform vec3  uColor;
uniform float uSpeed;
uniform float uScale;
uniform float uRotation;
uniform float uNoiseIntensity;

// Optimized noise function
float noise(vec2 texCoord) {
  return fract(sin(dot(texCoord, vec2(12.9898, 78.233))) * 43758.5453);
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2  rot = mat2(c, -s, s, c);
  return rot * uv;
}

void main() {
  // Pre-calculate expensive ops
  float rnd = noise(gl_FragCoord.xy);
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale;
  float tOffset = uSpeed * uTime;

  tex.y += 0.03 * sin(8.0 * tex.x - tOffset);

  // Simplified pattern math for speed
  float pattern = 0.6 + 0.4 * sin(5.0 * (tex.x + tex.y + cos(3.0 * tex.x + 5.0 * tex.y) + 0.02 * tOffset) + sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));

  vec4 col = vec4(uColor, 1.0) * vec4(pattern) - rnd / 15.0 * uNoiseIntensity;
  col.a = 1.0;
  gl_FragColor = col;
}
`;

// 3. RENDER COMPONENT
const SilkPlane = ({ uniforms }) => {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      // Use efficient native clock
      ref.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh>
      {/* 4. GEOMETRY HACK: A 2x2 plane covers the whole screen in clip space, 
          removing the need for viewport resizing logic entirely. */}
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={ref}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false} // Disable depth writing
        depthTest={false} // Disable depth testing
      />
    </mesh>
  );
};

// 5. MAIN COMPONENT
const Silk = memo(({ speed = 0.2, scale = 1, color = '#C5A059', noiseIntensity = 1.5, rotation = 0, pixelRatio = 1 }) => {

  const uniforms = useMemo(
    () => ({
      uSpeed: { value: speed },
      uScale: { value: scale },
      uNoiseIntensity: { value: noiseIntensity },
      uColor: { value: new Color(...hexToNormalizedRGB(color)) },
      uRotation: { value: rotation },
      uTime: { value: 0 }
    }),
    [speed, scale, noiseIntensity, color, rotation]
  );

  return (
    <div className="w-full h-full pointer-events-none">
      <Canvas
        // 6. CRITICAL PERFORMANCE FLAGS
        dpr={pixelRatio} // Force 1x resolution (retina is overkill for noise)
        gl={{ 
          antialias: false, // No AA needed for noise
          alpha: false, // Background is opaque
          powerPreference: "high-performance",
          depth: false, // No depth buffer needed
          stencil: false // No stencil buffer needed
        }}
        camera={{ position: [0, 0, 1], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        <SilkPlane uniforms={uniforms} />
      </Canvas>
    </div>
  );
});

Silk.displayName = 'Silk';
export default Silk;