import bpy, sys

in_fbx, out_glb = sys.argv[-2], sys.argv[-1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=in_fbx, use_anim=True)

# Fix Mixamo FBX alpha/specular glitches (forces clean opaque matte look)
for mat in bpy.data.materials:
    if not mat.use_nodes:
        continue
    nt = mat.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not bsdf:
        continue
    for sock_name, val in [
        ("Alpha", 1.0),
        ("Metallic", 0.0),
        ("Roughness", 0.72),
        ("Specular IOR Level", 0.3),
        ("Coat Weight", 0.0),
        ("Transmission Weight", 0.0),
    ]:
        sock = bsdf.inputs.get(sock_name)
        if sock is not None:
            for link in list(sock.links):
                nt.links.remove(link)
            sock.default_value = val
    if hasattr(mat, "blend_method"):
        mat.blend_method = "OPAQUE"

# Bind Blender 5 slotted action if present
for obj in bpy.data.objects:
    if obj.type == "ARMATURE" and obj.animation_data and obj.animation_data.action:
        act = obj.animation_data.action
        if hasattr(act, "slots") and len(act.slots) > 0:
            obj.animation_data.action_slot = act.slots[0]

bpy.ops.export_scene.gltf(
    filepath=out_glb,
    export_format="GLB",
    export_animations=True,
    export_force_sampling=True,
    export_materials="EXPORT",
)
