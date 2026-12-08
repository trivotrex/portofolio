import * as THREE from "three";
import { CAMERA_LOOKAT_POINTS, CAMERA_POSITION_POINTS } from "@/lib/scroll";

export function createCameraSplines(): {
  positionCurve: THREE.CatmullRomCurve3;
  lookAtCurve: THREE.CatmullRomCurve3;
} {
  const positionVectors = CAMERA_POSITION_POINTS.map(
    ([x, y, z]) => new THREE.Vector3(x, y, z)
  );
  const lookAtVectors = CAMERA_LOOKAT_POINTS.map(
    ([x, y, z]) => new THREE.Vector3(x, y, z)
  );

  return {
    positionCurve: new THREE.CatmullRomCurve3(
      positionVectors,
      false,
      "catmullrom",
      0.45
    ),
    lookAtCurve: new THREE.CatmullRomCurve3(
      lookAtVectors,
      false,
      "catmullrom",
      0.45
    ),
  };
}
