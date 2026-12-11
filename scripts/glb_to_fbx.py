import bpy
import os

in_path = os.path.abspath("assets/character/2-model/director.glb")
out_path = os.path.abspath("assets/character/2-model/director.fbx")

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=in_path)

for obj in list(bpy.data.objects):
    if obj.type == "ARMATURE":
        bpy.data.objects.remove(obj, do_unlink=True)

bpy.ops.file.pack_all()
bpy.ops.export_scene.fbx(
    filepath=out_path,
    path_mode="COPY",
    embed_textures=True,
    use_mesh_modifiers=True,
)
print("Exported:", out_path)
