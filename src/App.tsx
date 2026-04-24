import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { useState } from "react";

function Model({ color }) {
  const { scene } = useGLTF("/model.glb");

  scene.traverse((child) => {
    if (child.isMesh) {
      child.material.map = null; // important if model has texture
      child.material.color.set(color);
    }
  });

  return <primitive object={scene} scale={1.5} />;
}

export default function App() {
  // 🎨 color list
  const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffffff", "#ffd700"];

  const [index, setIndex] = useState(0);

  function changeColor() {
    setIndex((prev) => (prev + 1) % colors.length);
  }

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#000" }}>
      {/* BUTTON */}
      <button
        onClick={changeColor}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 1,
          padding: "10px 15px",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        Change Color
      </button>

      <Canvas camera={{ position: [0, 1, 4] }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} />

        <Model color={colors[index]} />
        <OrbitControls />
      </Canvas>
    </div>
  );
}
