import bpy
import os

ANIM_DIR = os.path.abspath("assets/character/3-animations")
BASE_FBX = os.path.join(ANIM_DIR, "director_idle.fbx")
CLIPS = ["walk", "wave", "point", "present", "nod"]
RAW_OUT = os.path.abspath("assets/character/director_raw.glb")

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=BASE_FBX)

base_arm = next((o for o in bpy.data.objects if o.type == "ARMATURE"), None)
if not base_arm:
    raise RuntimeError("No armature found in director_idle.fbx")

base_arm.animation_data_create()

def bind_and_push_nla(arm, action, name):
    action.name = name
    action.use_fake_user = True
    # Ensure action is evaluated on base_arm (handles Blender 5.x slotted actions)
    arm.animation_data.action = action
    slot = None
    if hasattr(action, "slots") and len(action.slots) > 0:
        slot = action.slots[0]
        if hasattr(arm.animation_data, "action_slot"):
            arm.animation_data.action_slot = slot

    track = arm.animation_data.nla_tracks.new()
    track.name = name
    start_f = int(action.frame_range[0])
    strip = track.strips.new(name, start_f, action)
    strip.name = name
    if slot is not None and hasattr(strip, "action_slot"):
        strip.action_slot = slot
    print(f"  + {name}: frames {action.frame_range[0]:.0f}..{action.frame_range[1]:.0f}")

if base_arm.animation_data.action:
    bind_and_push_nla(base_arm, base_arm.animation_data.action, "idle")
    base_arm.animation_data.action = None

for clip in CLIPS:
    fbx_path = os.path.join(ANIM_DIR, f"director_{clip}.fbx")
    if not os.path.exists(fbx_path):
        print(f"WARNING: Missing {fbx_path}")
        continue

    before_objs = set(bpy.data.objects)
    before_acts = set(bpy.data.actions)
    bpy.ops.import_scene.fbx(filepath=fbx_path)

    new_objs = set(bpy.data.objects) - before_objs
    new_acts = list(set(bpy.data.actions) - before_acts)

    if new_acts:
        bind_and_push_nla(base_arm, new_acts[0], clip)
        base_arm.animation_data.action = None
    else:
        print(f"WARNING: No action in {fbx_path}")

    for obj in list(new_objs):
        bpy.data.objects.remove(obj, do_unlink=True)

for obj in list(bpy.data.objects):
    if obj.type == "ARMATURE" and obj != base_arm:
        bpy.data.objects.remove(obj, do_unlink=True)

export_props = set(bpy.ops.export_scene.gltf.get_rna_type().properties.keys())
kwargs = {
    "filepath": RAW_OUT,
    "export_format": "GLB",
    "export_animations": True,
    "export_force_sampling": True,
    "export_yup": True,
}
if "export_animation_mode" in export_props:
    kwargs["export_animation_mode"] = "NLA_TRACKS"
elif "export_nla_strips" in export_props:
    kwargs["export_nla_strips"] = True

bpy.ops.export_scene.gltf(**kwargs)
print("Exported:", RAW_OUT)
