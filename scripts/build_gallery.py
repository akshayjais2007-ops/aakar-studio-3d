import bpy
import math
import os

RAW_OUT = os.path.abspath("assets/gallery_raw.glb")
bpy.ops.wm.read_factory_settings(use_empty=True)

def make_mat(name, color, roughness=0.75, metallic=0.0, alpha=1.0, emission=None):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
        if hasattr(mat, "blend_method"):
            mat.blend_method = "BLEND"
    if emission is not None and "Emission Color" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
        bsdf.inputs["Emission Strength"].default_value = 0.8
    return mat

# Warm, colorful creative boutique studio palette (ditching cold office white)
m_floor = make_mat("WarmSandstone", (0.84, 0.78, 0.69), roughness=0.52)
m_joint = make_mat("SandJoint", (0.68, 0.61, 0.52), roughness=0.88)
m_feature_wall = make_mat("ForestCharcoalWall", (0.11, 0.14, 0.12), roughness=0.82)
m_plaster = make_mat("WarmCreamPlaster", (0.93, 0.89, 0.83), roughness=0.84)
m_oak = make_mat("WarmOakWood", (0.56, 0.37, 0.22), roughness=0.48)
m_terracotta = make_mat("TerracottaClay", (0.72, 0.34, 0.22), roughness=0.62)
m_ochre = make_mat("SaffronOchre", (0.85, 0.60, 0.20), roughness=0.55)
m_cobalt = make_mat("StudioCobalt", (0.16, 0.32, 0.56), roughness=0.55)
m_emerald = make_mat("StudioEmerald", (0.14, 0.38, 0.27), roughness=0.55)
m_obsidian = make_mat("MatteObsidian", (0.07, 0.06, 0.06), roughness=0.36, metallic=0.15)
m_steel = make_mat("WarmBronzeSteel", (0.12, 0.10, 0.09), roughness=0.34, metallic=0.65)
m_bronze = make_mat("BrushedBronze", (0.74, 0.55, 0.32), roughness=0.26, metallic=0.88)
m_glass = make_mat("ArchGlass", (0.84, 0.88, 0.86), roughness=0.05, metallic=0.08, alpha=0.26)
m_paper = make_mat("WarmPaper", (0.97, 0.94, 0.89), roughness=0.88)
m_screen = make_mat("ScreenSurface", (0.08, 0.09, 0.10), roughness=0.18, metallic=0.1)
m_foliage = make_mat("OliveLeaf", (0.16, 0.28, 0.17), roughness=0.62)
m_glow = make_mat("WarmAmberLight", (1.0, 0.90, 0.72), roughness=0.2, emission=(1.0, 0.88, 0.68))

def t(x, y_up, z_three):
    return (x, -z_three, y_up)

def add_box(name, loc, size, mat, rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(scale=True)
    obj.data.materials.append(mat)
    if bevel > 0:
        mod = obj.modifiers.new(name="Bevel", type="BEVEL")
        mod.width = bevel
        mod.segments = 2
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return obj

def add_cyl(name, loc, radius, depth, mat, rot=(0, 0, 0), verts=24):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot
    )
    obj = bpy.context.active_object
    obj.name = name
    obj.data.materials.append(mat)
    return obj

# 1. Warm sandstone floor + subtle grout grid
add_box("Floor", t(0.0, -0.05, -2.5), (16.0, 28.0, 0.1), m_floor)
for z in range(-13, 10, 2):
    add_box(f"JointZ_{z}", t(0.0, 0.002, z), (14.0, 0.015, 0.004), m_joint)
for x in [-2.0, 0.0, 2.0]:
    add_box(f"JointX_{x}", t(x, 0.002, -2.5), (0.015, 24.0, 0.004), m_joint)

# 2. Deep Forest-Charcoal Feature Showcase Wall + Brushed Bronze dado trim + Oak slats
add_box("RightWall", t(3.65, 2.25, -5.0), (0.28, 17.5, 4.5), m_feature_wall)
add_box("RightSkirting", t(3.50, 0.07, -5.0), (0.04, 17.5, 0.14), m_bronze)
add_box("RightBronzeRail", t(3.50, 3.25, -5.0), (0.03, 17.5, 0.04), m_bronze)

# Warm oak vertical architectural timber slats near the entrance & consultation corner
for z in [2.9, 2.65, 2.4, 2.15, 1.9, -10.8, -11.05, -11.3, -11.55]:
    add_box(f"OakSlat_{z}", t(3.48, 2.2, z), (0.06, 0.09, 4.1), m_oak)

add_box("BackWall", t(0.0, 2.25, -13.5), (8.2, 0.28, 4.5), m_plaster)
add_box("BackTerracottaPanel", t(1.8, 2.2, -13.34), (2.2, 0.04, 3.6), m_terracotta)

# 3. Warm Oak Ceiling Beams + Track Spotlights
for z in [2.5, 0.0, -2.5, -5.0, -7.5, -10.0, -12.5]:
    add_box(f"Beam_{z}", t(0.0, 4.35, z), (7.8, 0.26, 0.34), m_oak)
add_box("CeilingSoffitRight", t(2.6, 4.40, -5.0), (2.4, 17.5, 0.22), m_plaster)
add_box("TrackRail", t(2.45, 4.22, -5.0), (0.06, 15.0, 0.05), m_steel)

for z in [-0.8, -3.0, -4.65, -6.3, -7.95, -9.8]:
    add_cyl(f"Spot_{z}", t(2.45, 4.08, z), 0.045, 0.14, m_steel, rot=(0, math.radians(-38), 0))
    add_cyl(f"SpotGlow_{z}", t(2.50, 4.04, z), 0.036, 0.02, m_glow, rot=(0, math.radians(-38), 0))

for z in [3.5, -0.5, -4.5, -8.5, -12.5]:
    add_box(f"LeftColumn_{z}", t(-3.4, 2.25, z), (0.28, 0.28, 4.5), m_plaster)
add_box("LeftTopBeam", t(-3.4, 4.35, -4.5), (0.3, 17.0, 0.35), m_oak)

# 4. Wide Double-Leaf Automatic Glass Entrance (z = +3.5)
add_box("FacadeHeader", t(0.1, 3.85, 3.5), (7.3, 0.22, 1.3), m_plaster)
add_box("FacadeRightWall", t(2.85, 1.65, 3.5), (1.7, 0.22, 3.3), m_plaster)
add_box("FacadeLeftWall", t(-2.5, 1.65, 3.5), (1.8, 0.22, 3.3), m_plaster)
add_box("FacadeMullionL", t(-1.6, 1.65, 3.5), (0.08, 0.14, 3.3), m_steel)
add_box("FacadeMullionR", t(2.0, 1.65, 3.5), (0.08, 0.14, 3.3), m_steel)
add_box("BronzePlaque", t(2.75, 1.75, 3.63), (0.82, 0.03, 0.26), m_bronze, bevel=0.008)

door_l = add_box("DoorLeft", t(-0.7, 1.62, 3.5), (1.8, 0.04, 3.22), m_glass)
for name, loc, size, mat in [
    ("DoorL_EdgeInner", t(0.18, 1.62, 3.5), (0.05, 0.07, 3.22), m_steel),
    ("DoorL_EdgeOuter", t(-1.58, 1.62, 3.5), (0.05, 0.07, 3.22), m_steel),
    ("DoorL_Handle", t(0.08, 1.15, 3.56), (0.03, 0.04, 0.55), m_bronze),
]:
    part = add_box(name, loc, size, mat)
    part.parent = door_l
    part.matrix_parent_inverse = door_l.matrix_world.inverted()

door_r = add_box("DoorRight", t(1.1, 1.62, 3.5), (1.8, 0.04, 3.22), m_glass)
for name, loc, size, mat in [
    ("DoorR_EdgeInner", t(0.22, 1.62, 3.5), (0.05, 0.07, 3.22), m_steel),
    ("DoorR_EdgeOuter", t(1.98, 1.62, 3.5), (0.05, 0.07, 3.22), m_steel),
    ("DoorR_Handle", t(0.32, 1.15, 3.56), (0.03, 0.04, 0.55), m_bronze),
]:
    part = add_box(name, loc, size, mat)
    part.parent = door_r
    part.matrix_parent_inverse = door_r.matrix_world.inverted()

# 5. Chapter 3: Warm Oak Craft Table + Colorful Swatch Books & Studio Props
add_box("CraftTableTop", t(2.55, 0.80, -0.8), (1.35, 1.85, 0.08), m_oak, bevel=0.015)
add_box("CraftLeg1", t(2.55, 0.38, -0.15), (1.15, 0.14, 0.76), m_obsidian, bevel=0.01)
add_box("CraftLeg2", t(2.55, 0.38, -1.45), (1.15, 0.14, 0.76), m_obsidian, bevel=0.01)
add_box("Laptop1Base", t(2.45, 0.855, -1.25), (0.36, 0.24, 0.014), m_steel)
add_box("Laptop1Screen", t(2.45, 0.96, -1.12), (0.36, 0.014, 0.22), m_obsidian, rot=(math.radians(-16), 0, 0))
# Desk 1 studio chair (behind Desk 1 at z = -2.05)
add_box("Chair1Seat", t(2.45, 0.46, -2.05), (0.48, 0.46, 0.06), m_terracotta, bevel=0.015)
add_box("Chair1Back", t(2.45, 0.78, -2.26), (0.46, 0.06, 0.52), m_terracotta, bevel=0.015)
add_cyl("Chair1Stem", t(2.45, 0.23, -2.05), 0.03, 0.44, m_steel)
add_cyl("Chair1Base", t(2.45, 0.015, -2.05), 0.26, 0.025, m_steel)
# Colorful studio Pantone/brand swatch cards on table
add_box("Swatch1", t(2.25, 0.85, -1.25), (0.14, 0.20, 0.015), m_terracotta, rot=(0, 0, 0.22))
add_box("Swatch2", t(2.38, 0.85, -1.32), (0.14, 0.20, 0.015), m_ochre, rot=(0, 0, -0.12))
add_box("Swatch3", t(2.52, 0.85, -1.22), (0.14, 0.20, 0.015), m_emerald, rot=(0, 0, 0.08))
add_box("Swatch4", t(2.66, 0.85, -1.30), (0.14, 0.20, 0.015), m_cobalt, rot=(0, 0, -0.18))
add_cyl("CoffeeMug", t(2.22, 0.89, -0.88), 0.042, 0.095, m_terracotta)
add_cyl("LampBase", t(2.85, 0.855, -0.25), 0.09, 0.02, m_bronze)
add_cyl("LampStem", t(2.85, 1.08, -0.25), 0.012, 0.44, m_bronze)
add_cyl("LampShade", t(2.78, 1.28, -0.25), 0.13, 0.06, m_terracotta, rot=(0, math.radians(15), 0))

# 6. Chapter 4: FOUR Museum Showcase Frames on the Deep Feature Wall
for i, z in enumerate([-3.0, -4.65, -6.3, -7.95], start=1):
    add_box(f"FrameOuter_{i}", t(3.48, 1.68, z), (0.07, 1.38, 1.56), m_obsidian, bevel=0.01)
    add_box(f"FrameBronze_{i}", t(3.44, 1.68, z), (0.02, 1.28, 1.46), m_bronze)
    add_box(f"Screen_0{i}", t(3.42, 1.68, z), (0.015, 1.22, 1.40), m_screen)

# 7. Chapter 5 & 6: Warm Obsidian & Oak Consultation Desk + Terracotta Planter
add_box("ConsultDeskTop", t(2.5, 0.78, -9.8), (1.25, 1.65, 0.07), m_oak, bevel=0.012)
add_box("ConsultDeskBody", t(2.55, 0.37, -9.8), (1.05, 1.45, 0.74), m_obsidian, bevel=0.01)
add_box("DeskBronzeTrim", t(1.98, 0.75, -9.8), (0.02, 1.62, 0.03), m_bronze)
add_box("Sketchbook", t(2.35, 0.825, -9.55), (0.30, 0.22, 0.018), m_paper, rot=(0, 0, -0.12))
add_box("PenTray", t(2.55, 0.825, -10.15), (0.07, 0.22, 0.015), m_bronze)
add_box("Laptop2Base", t(2.50, 0.83, -10.18), (0.36, 0.24, 0.014), m_steel)
add_box("Laptop2Screen", t(2.50, 0.935, -10.05), (0.36, 0.014, 0.22), m_obsidian, rot=(math.radians(-16), 0, 0))
# Desk 2 studio chair (behind Desk 2 at z = -10.92)
add_box("Chair2Seat", t(2.50, 0.46, -10.92), (0.48, 0.46, 0.06), m_emerald, bevel=0.015)
add_box("Chair2Back", t(2.50, 0.78, -11.13), (0.46, 0.06, 0.52), m_emerald, bevel=0.015)
add_cyl("Chair2Stem", t(2.50, 0.23, -10.92), 0.03, 0.44, m_steel)
add_cyl("Chair2Base", t(2.50, 0.015, -10.92), 0.26, 0.025, m_steel)

# Terracotta ceramic planter with lush dark-olive tree
add_cyl("PlanterPot", t(2.85, 0.30, -12.2), 0.28, 0.60, m_terracotta, verts=32)
add_cyl("TreeTrunk", t(2.85, 0.95, -12.2), 0.026, 1.0, m_oak)
for dx, dy, dz, r in [
    (0.0, 1.48, 0.0, 0.24),
    (-0.18, 1.34, 0.12, 0.19),
    (0.16, 1.38, -0.12, 0.20),
    (0.06, 1.66, 0.05, 0.18),
    (-0.10, 1.56, -0.14, 0.17),
]:
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=r, location=t(2.85 + dx, dy, -12.2 + dz))
    leaf = bpy.context.active_object
    leaf.data.materials.append(m_foliage)

bpy.ops.export_scene.gltf(
    filepath=RAW_OUT,
    export_format="GLB",
    export_yup=True,
    export_materials="EXPORT",
)
print("Exported warm boutique gallery:", RAW_OUT)
