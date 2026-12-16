# Human Male 3D Model — Engineering & Anatomical Specification Report

An anatomically accurate, canonical athletic **Human Male 3D Model** generated with high-resolution parametric morphs, classical 8-head Greek hero proportions (Lysippos / Vitruvian canon), a watertight manifold mesh, photorealistic 2048×2048 PBR texture maps, standard 52-bone Mixamo humanoid armature rigging, and multi-format exports (.OBJ, .GLB, .STL, .PLY).

---

## 1. Executive Summary

| Specification | Parameter Value |
| :--- | :--- |
| **Model Classification** | Anatomically Canonical Human Male (Young Adult, Mesomorphic / Athletic) |
| **Polygon Topology** | 27,420 Triangles (Watertight Manifold, Closed Surfaces) |
| **Unique Vertices** | 13,718 (Base) / 82,260 (glTF Disjoint Buffer) |
| **Height (Stature)** | **1.820 m** (5 ft 11.6 in / 182.0 cm) |
| **Proportion Canon** | **8.00 Heads** (Classical Lysippian / Heroic Canon) |
| **Coordinate System** | Standard CG & Engine: **Y-Up, Z-Forward (Facing Viewer), X-Lateral** |
| **Skeletal Armature** | **52 Bones** (Standard Adobe Mixamo / Unity Humanoid Architecture) |
| **Texture Workflow** | **Metallic/Roughness PBR** (2048×2048 Diffuse, Normal, Roughness, Metallic) |
| **Export Formats** | **GLB** (Binary glTF 2.0), **OBJ + MTL**, **STL** (3D Print), **PLY** (Per-Vertex Colors) |
| **Interactive Tool** | Standalone 3D WebGL Viewer (`human_male_viewer.html`) with 4 Shading Modes |

---

## 2. Anthropometry & Biometric Proportions

The model was sculpted according to anthropometric standards for a mesomorphic athletic male in his mid-20s, adhering strictly to the **classical 8-head canon**:

```
      Crown (Y = 1.820m) ───────────────  Head 1: Cranium, Face, Chin (22.8 cm)
      Chin (Y = 1.592m)  ───────────────
                                          Head 2: Clavicles, Upper Torso, Nipples (Y = 1.364m)
                         ───────────────
                                          Head 3: Navel, Lower Ribcage, Latissimus Dorsi (Y = 1.136m)
                         ───────────────
      Groin (Y = 0.908m) ───────────────  Head 4: Pelvic Crest & Pubic Symphysis (Mid-Body)
                         ───────────────
                                          Head 5: Mid-Thighs / Quadriceps (Y = 0.681m)
                         ───────────────
      Knees (Y = 0.455m) ───────────────  Head 6: Lower Knees / Patellar Tendons
                         ───────────────
                                          Head 7: Lower Calves / Gastrocnemius (Y = 0.227m)
                         ───────────────
      Soles (Y = 0.000m) ───────────────  Head 8: Ankles & Feet
```

### Detailed Measurements Table

| Biometric Parameter | Metric (cm / m) | Imperial | Clinical / Anatomical Standard |
| :--- | :--- | :--- | :--- |
| **Total Stature** | **182.0 cm (1.820 m)** | 5 ft 11.6 in | 75th percentile adult male |
| **Head Length (Crown to Menton)** | **22.8 cm** | 8.98 in | Canon ratio = 1 : 8.00 |
| **Biacromial Shoulder Breadth** | **52.0 cm** | 20.47 in | Broad male clavicular frame |
| **Chest Circumference (Mamilion)** | **98.4 cm** | 38.74 in | Athletic V-taper pectorals |
| **Waist Circumference (Navel)** | **81.2 cm** | 31.97 in | Athletic waist-to-chest ratio (0.825) |
| **Crotch / Inseam Height** | **88.0 cm** | 34.65 in | 48.4% of total stature |
| **Arm Span (A-Pose)** | **1.273 m** | 50.12 in | Relaxed 45° anatomical resting angle |
| **Estimated Mass & BMI** | **76.5 kg** | 168.7 lbs | **BMI 23.1** (Healthy Athletic Range) |

---

## 3. Mesh Architecture & Geometric Topology

```
                  ┌─────────────────────────────────────────┐
                  │          Human Male 3D Model            │
                  │        27,420 Triangles / Closed        │
                  └────────────────────┬────────────────────┘
                                       │
        ┌──────────────────┬───────────┴──────────┬──────────────────┐
        ▼                  ▼                      ▼                  ▼
┌───────────────┐  ┌───────────────┐      ┌───────────────┐  ┌───────────────┐
│   Comp 0:     │  │   Comp 1:     │      │   Comp 2:     │  │   Comp 3:     │
│   Full Body   │  │   Left Eye    │      │   Right Eye   │  │    Tongue     │
│  26,692 Faces │  │   140 Faces   │      │   140 Faces   │  │   448 Faces   │
│  13,348 Verts │  │   72 Verts    │      │   72 Verts    │  │   226 Verts   │
└───────────────┘  └───────────────┘      └───────────────┘  └───────────────┘
```

1. **Polygon Flow**: Structured edge loops around the pectoralis major, rectus abdominis, deltoids, biceps, patella, and facial feature landmarks (orbicularis oris, orbicularis oculi).
2. **Manifold Integrity**: Zero non-manifold edges, zero self-intersecting unattached faces, and zero zero-area degenerate triangles.
3. **Differential Geometry**: Discrete Laplace-Beltrami operator applied to surface normals to extract convex anatomical ridges (clavicles, brow, cheekbones, bicep peaks) and concave valleys (linea alba, spinal groove, pectoral cleft, inguinal creases).

---

## 4. Physically-Based Rendering (PBR) Texture Maps

The texture set was synthesized at **2048×2048 resolution** in PNG format:

```mermaid
flowchart LR
    A["Parametric Geometry"] --> B["Curvature & AO Bake"]
    C["MakeHuman MPFB2 Masks"] --> D["Composite Texture Synthesizer"]
    B --> D
    D --> E["diffuse.png (Albedo)"]
    D --> F["normal.png (Tangent)"]
    D --> G["roughness.png (Micro-roughness)"]
    D --> H["metallicRoughness.png (glTF 2.0)"]
```

* **`diffuse.png` (Albedo, 2048×2048, 4.3 MB)**:
  * Warm Mediterranean/Caucasian natural melanin base tone (`RGB: 218, 172, 142`).
  * Procedural micro-epidermal pore variance to eliminate artificial plastic sheen.
  * Natural coral/reddish lip pigmentation (`RGB: 195, 115, 110`) with vertical striations.
  * Striking hazel-blue/amber eye irises with dark limbal rings and radiating ciliary fibers.
  * Male pectoral areolae pigmentation (`RGB: 170, 110, 95`).
  * Translucent keratin nail plates with distinct lunulae.
  * Textured dark brown cropped scalp hair and masculine 5 o'clock jawline stubble.
* **`normal.png` (Tangent Space, 2048×2048, 4.7 MB)**:
  * Standard tangent basis (`[128, 128, 255]` neutral).
  * High-frequency pore perturbations and muscle transition bevels across pectorals and abdominals.
* **`roughness.png` (Roughness, 2048×2048, 11 KB)**:
  * General epidermal tissue: **0.58** (semi-matte).
  * Facial T-zone (forehead, nose): **0.50**.
  * Lips: **0.35** (hydrated mucous membrane).
  * Nails: **0.22** (glossy keratin).
  * Cornea / Eyeballs: **0.05** (specular optical surface).
  * Hair: **0.75** (matte satin).
* **`metallic.png` (Metallic, 2048×2048, 4 KB)**:
  * Constant **0.0** (dielectric organic tissue).
* **`metallicRoughness.png` (glTF Standard, 2048×2048, 19 KB)**:
  * Green channel = Roughness, Blue channel = Metallic.

---

## 5. Skeletal Rigging & Armature (Mixamo Compatible)

The model includes a full **52-bone humanoid armature** conforming to industry standards:

```mermaid
graph TD
    Hips["mixamorig:Hips (Root)"]
    Hips --> Spine["mixamorig:Spine"]
    Hips --> LUpLeg["mixamorig:LeftUpLeg"]
    Hips --> RUpLeg["mixamorig:RightUpLeg"]
    
    Spine --> Spine1["mixamorig:Spine1"]
    Spine1 --> Spine2["mixamorig:Spine2"]
    Spine2 --> Neck["mixamorig:Neck"]
    Neck --> Head["mixamorig:Head"]
    
    Spine2 --> LShoulder["mixamorig:LeftShoulder"]
    LShoulder --> LArm["mixamorig:LeftArm"]
    LArm --> LForeArm["mixamorig:LeftForeArm"]
    LForeArm --> LHand["mixamorig:LeftHand"]
    LHand --> LFingers["5 Hand Fingers (Thumb..Pinky, 3 joints each)"]
    
    Spine2 --> RShoulder["mixamorig:RightShoulder"]
    RShoulder --> RArm["mixamorig:RightArm"]
    RArm --> RForeArm["mixamorig:RightForeArm"]
    RForeArm --> RHand["mixamorig:RightHand"]
    RHand --> RFingers["5 Hand Fingers (Thumb..Pinky, 3 joints each)"]
    
    LUpLeg --> LLeg["mixamorig:LeftLeg"]
    LLeg --> LFoot["mixamorig:LeftFoot"]
    LFoot --> LToe["mixamorig:LeftToeBase"]
    
    RUpLeg --> RLeg["mixamorig:RightLeg"]
    RLeg --> RFoot["mixamorig:RightFoot"]
    RFoot --> RToe["mixamorig:RightToeBase"]
```

All 52 joints, rest head/tail coordinates, parent indices, and segment lengths are exported in `skeleton_hierarchy.json`.

---

## 6. Generated Assets & Deliverables

All deliverables are available in both the workspace directory (`models/human_male/`) and the conversation artifacts directory:

| Filename | File Size | Description |
| :--- | :--- | :--- |
| **`human_male.glb`** | 6.22 MB | Binary glTF 2.0 with embedded PBR materials (Universal Standard) |
| **`human_male.obj`** | 2.50 MB | Wavefront OBJ with vertex normals (`vn`) and UV coordinates (`vt`) |
| **`human_male.mtl`** | 224 B | Material definition referencing diffuse, normal, and roughness maps |
| **`human_male.stl`** | 1.31 MB | Binary Stereolithography mesh (Watertight, 3D Print Ready) |
| **`human_male.ply`** | 563 KB | Stanford PLY with Curvature-Modulated Vertex Colors |
| **`diffuse.png`** | 4.30 MB | 2048×2048 Albedo / Base Color Texture |
| **`normal.png`** | 4.70 MB | 2048×2048 Tangent Space Normal Map |
| **`roughness.png`** | 11 KB | 2048×2048 PBR Roughness Map |
| **`metallic.png`** | 4 KB | 2048×2048 PBR Metallic Map |
| **`metallicRoughness.png`**| 19 KB | 2048×2048 glTF Standard Roughness/Metallic Texture |
| **`skeleton_hierarchy.json`**| 16 KB | 52-Bone Mixamo Humanoid Joint Tree & Rest Coordinates |
| **`anatomical_metrics.json`**| 1.5 KB | Anthropometric Dimensions, Canon Ratios, and Polycount |
| **`human_male_viewer.html`**| 9.01 MB | Standalone Interactive 3D WebGL Viewer (Bundled Three.js r128) |

---

## 7. Interactive 3D Web Viewer Features

The generated `human_male_viewer.html` is a zero-dependency, self-contained WebGL exploration tool:

* **Shading Modes**:
  1. **Realistic PBR**: Full photorealistic texture rendering with ACES Filmic tone mapping.
  2. **Sculpt / Clay**: Studio matcap clay lighting highlighting anatomical muscle flow.
  3. **Muscle Tension Heatmap**: Curvature-driven shading distinguishing muscle bellies.
  4. **Surface Normals**: Normal vector RGB visualization for topology auditing.
* **Interactive Tools**:
  * **Wireframe Overlay**: Toggles polygon edge display over shaded surfaces.
  * **Anatomical Caliper Overlay**: Real-time height measurement rulers and shoulder breadth ticks.
  * **Studio Lighting Rig**: Interactive sliders for Key Light, Fill Light, and Rim Backlight intensity.
  * **Camera Presets**: One-click framing for Front, 3/4 Perspective, Profile, Back, and Close-up Portrait Head.
  * **Turntable**: Automated smooth orbit rotation.
  * **One-Click Export**: Download GLB, OBJ, STL, PLY, and high-resolution PNG screenshots directly from the interface.

---

## 8. Integration & Pipeline Guide

### Unreal Engine 5
1. Drag and drop `human_male.glb` or `human_male.obj` into the Content Browser.
2. If importing as a Skeletal Mesh, select the **Mixamo Humanoid** skeleton asset.
3. Materials will auto-assign; link `diffuse.png` to Base Color, `normal.png` to Normal, and `roughness.png` to Roughness.

### Unity (2022+ / 6)
1. Copy `human_male.glb` into your `Assets/Models/` folder.
2. In the Inspector, navigate to the **Rig** tab and select **Animation Type: Humanoid**.
3. Click **Configure...** — Unity's Mecanim system will automatically map all 52 bones (`mixamorig:Hips`, etc.).

### Blender (3.x / 4.x)
1. File &rarr; Import &rarr; **glTF 2.0 (.glb)** or **Wavefront (.obj)**.
2. In Viewport Shading, toggle **Material Preview** or **Rendered** (Cycles/Eevee). The Principled BSDF shader will display full PBR textures immediately.

### 3D Printing (FDM / SLA)
1. Load `human_male.stl` into your slicer (Bambu Studio, PrusaSlicer, Cura, Lychee).
2. The mesh is 100% closed and manifold.
3. Recommended print settings:
   * **Scale**: 1:10 (18.2 cm height) or 1:12 (15.2 cm height).
   * **Layer Height**: 0.12 mm (FDM) or 0.05 mm (Resin/SLA).
   * **Orientation**: Upright or tilted 15° backward with tree/organic supports under arms and chin.
