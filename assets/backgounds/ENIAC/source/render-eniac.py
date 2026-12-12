import math
import json
import sys
from pathlib import Path
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

source = Path.cwd() / "assets/work/portfolio-handoff/01_ENIAC"
deliverable = Path.cwd() / "assets/Homepage/Project_Covers/ENIAC/source"
scratch = Path(__file__).parent
testing = "--test" in sys.argv
scene = bpy.context.scene
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(
    filepath=str(source / "3D/Web/ENIAC_V3_CAD_With_References.glb"),
    import_pack_images=True,
)
for obj in list(bpy.data.objects):
    if obj.type == "MESH" and not obj.name.startswith("lcd_legacy_reference"):
        bpy.data.objects.remove(obj, do_unlink=True)


def finish(name, color, roughness, metallic, bump, coat=0.0):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, 1)
    material.use_nodes = True
    nodes = material.node_tree.nodes
    shader = nodes["Principled BSDF"]
    for key, value in {
        "Base Color": (*color, 1), "Roughness": roughness, "Metallic": metallic,
        "Coat Weight": coat, "Coat Roughness": .32
    }.items():
        shader.inputs[key].default_value = value
    if bump:
        coord = nodes.new("ShaderNodeTexCoord")
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 2400
        noise.inputs["Detail"].default_value = 2
        noise.inputs["Roughness"].default_value = .63
        detail = nodes.new("ShaderNodeBump")
        detail.inputs["Strength"].default_value = .21
        detail.inputs["Distance"].default_value = bump
        links = material.node_tree.links
        links.new(coord.outputs["Object"], noise.inputs["Vector"])
        links.new(noise.outputs["Fac"], detail.inputs["Height"])
        links.new(detail.outputs["Normal"], shader.inputs["Normal"])
    return material

shell_material = finish("Photo-informed | satin leaf-green prototype shell", (.062, .254, .039), .355, .025, .000056, .155)
case_bottom = finish("Photo-informed | leaf-green base and rear panel", (.045, .193, .027), .44, .015, .000049)
floor = finish("Forest-green studio surface", (.005, .012, .007), .69, .012, .000085)

enclosure = []
tessellation = deliverable/"rounded-v3-tessellation.json"
for component in json.loads(tessellation.read_text(encoding="utf-8")):
    role=component["role"]
    mesh=bpy.data.meshes.new("Analytic Fusion surfaces | "+role)
    mesh.from_pydata(component["vertices"], [], component["triangles"])
    mesh.update()
    for polygon in mesh.polygons:
        polygon.use_smooth = True
    mesh.normals_split_custom_set_from_vertices([tuple(n) if n is not None else (0,0,0) for n in component["normals"]])
    part=bpy.data.objects.new(role,mesh)
    part.data.materials.append(shell_material if role=="main_body" else case_bottom)
    scene.collection.objects.link(part)
    enclosure.append(part)

original_lcd = bpy.data.objects["lcd_legacy_reference__body1_36"]
bpy.context.view_layer.update()
points_before=[original_lcd.matrix_world @ v.co for v in original_lcd.data.vertices]
faces_before=[tuple(p.vertices) for p in original_lcd.data.polygons]
for item in list(bpy.data.objects):
    if item.type=="MESH" and item.name.startswith("lcd_legacy_reference"):
        bpy.data.objects.remove(item, do_unlink=True)
screen_mesh=bpy.data.meshes.new("Native LCD surface geometry")
screen_mesh.from_pydata(points_before,[],faces_before)
screen_mesh.update()
lcd=bpy.data.objects.new("Recessed LCD",screen_mesh)
scene.collection.objects.link(lcd)
bpy.context.view_layer.update()
vertices = [lcd.matrix_world @ v.co for v in lcd.data.vertices]
left = min(p.x for p in vertices)
right = max(p.x for p in vertices)
bottom = min(p.z for p in vertices)
top = max(p.z for p in vertices)
uvs = lcd.data.uv_layers.new(name="Native LCD projection")
lcd.data.uv_layers.active = uvs
for polygon in lcd.data.polygons:
    for index in polygon.loop_indices:
        point = vertices[lcd.data.loops[index].vertex_index]
        uvs.data[index].uv = ((point.x - left)/(right - left), (point.z - bottom)/(top - bottom))

material = finish("Original Idle expression | projected on the LCD surface", (.006, .011, .02), .27, .02, 0, .35)
nodes = material.node_tree.nodes
links = material.node_tree.links
shader = nodes["Principled BSDF"]
uv = nodes.new("ShaderNodeUVMap")
uv.uv_map = uvs.name
image_node = nodes.new("ShaderNodeTexImage")
image_node.image = bpy.data.images.load(str(source/"3D/Textures/Faces/Idle.png"),check_existing=True)
image_node.image.pack()
image_node.extension = "EXTEND"
links.new(uv.outputs["UV"],image_node.inputs["Vector"])
links.new(image_node.outputs["Color"],shader.inputs["Base Color"])
links.new(image_node.outputs["Color"],shader.inputs["Emission Color"])
shader.inputs["Emission Strength"].default_value = .59
lcd.data.materials.append(material)

sweep = [(-5, -.00015),(.105,-.00015)]
for i in range(1,33):
    a=math.pi/2*i/32
    sweep.append((.105+.32*math.sin(a), .32*(1-math.cos(a))-.00015))
sweep.append((.425,40))
points=[(x,y,z) for y,z in sweep for x in (-40,40)]
quads=[(i,i+1,i+3,i+2) for i in range(0,len(points)-2,2)]
sweep_mesh=bpy.data.meshes.new("Cyclorama")
sweep_mesh.from_pydata(points,[],quads)
sweep_mesh.update()
stage=bpy.data.objects.new("Forest-green studio cyclorama",sweep_mesh)
scene.collection.objects.link(stage)
stage.data.materials.append(floor)
for polygon in stage.data.polygons:
    polygon.use_smooth=True

world = bpy.data.worlds.new("Quiet forest studio")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (.085,.141,.113,1)
world.node_tree.nodes["Background"].inputs[1].default_value = .19
scene.world = world

def box(name, pos, point, watts, tint, sx, sy):
    lamp = bpy.data.lights.new(name,"AREA")
    lamp.energy = watts * .18
    lamp.color = tint
    lamp.shape = "RECTANGLE"
    lamp.size = sx
    lamp.size_y = sy
    obj = bpy.data.objects.new(name, lamp)
    scene.collection.objects.link(obj)
    obj.location = pos
    obj.rotation_euler = (Vector(point)-obj.location).to_track_quat("-Z","Y").to_euler()
    return obj

box("Large warm key", (-.24,-.26,.34),(0,0,.031),13.5,(1,.84,.68),.35,.20)
box("Soft cool front fill", (.16,-.28,.13),(0,-.024,.033),3.1,(.78,.91,1),.36,.26)
box("Warm seam and rim", (.17,.13,.245),(0,.009,.038),23.5,(1,.78,.55),.26,.12)
box("Forest backdrop bounce", (-.33,.27,.25),(-.08,.22,0),6.5,(.63,.88,.71),.37,.30)

bounds = [part.matrix_world @ Vector(vertex) for part in enclosure for vertex in part.bound_box]
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.use_denoising = True
scene.cycles.samples = 8 if testing else 16
scene.cycles.adaptive_threshold = .09 if testing else .077
scene.cycles.adaptive_min_samples = 5
scene.cycles.max_bounces = 6
scene.cycles.diffuse_bounces = 2
scene.cycles.glossy_bounces = 3
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.image_settings.color_depth = "8"
scene.render.resolution_percentage = 27 if testing else 100
scene.render.film_transparent = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = .08
scene.render.threads_mode = "FIXED"
scene.render.threads = 8

def frame(name, resolution, position, width, x, y):
    lens = bpy.data.cameras.new(name)
    lens.sensor_fit = "HORIZONTAL"
    lens.lens = 54
    obj = bpy.data.objects.new(name,lens)
    scene.collection.objects.link(obj)
    obj.location = position
    obj.rotation_euler = (Vector((0,-.005,.035))-obj.location).to_track_quat("-Z","Y").to_euler()
    scene.render.resolution_x, scene.render.resolution_y = resolution
    bpy.context.view_layer.update()
    def extent():
        coords=[world_to_camera_view(scene,obj,p) for p in bounds]
        return min(p.x for p in coords),max(p.x for p in coords),min(p.y for p in coords),max(p.y for p in coords)
    left,right,_,_=extent()
    lens.lens *= width/(right-left)
    left,right,base,peak=extent()
    lens.shift_x = (left+right)/2 - x
    lens.shift_y = ((base+peak)/2 - y) * resolution[1]/resolution[0]
    print(name, "camera framing", extent(), "lens",lens.lens)
    return obj, resolution

wide = frame("Expanded composition", (2560,1440), (.163,-.332,.138), .675,.509,.577)
portrait = frame("Collapsed composition", (1080,1920), (.127,-.341,.164), .845,.5,.571)

for name, (camera,resolution) in [("expanded",wide),("collapsed",portrait)]:
    scene.camera=camera
    scene.render.resolution_x,scene.render.resolution_y=resolution
    bpy.context.view_layer.update()
    dependency=bpy.context.evaluated_depsgraph_get()
    if testing:
        ray=(Vector((.002,-.05715,.034))-camera.location).normalized()
        cast=scene.ray_cast(dependency,camera.location,ray)
        print("LCD ray",cast[0],cast[4].name if cast[0] else None,cast[1])
        for corner in camera.data.view_frame(scene=scene):
            cast=scene.ray_cast(dependency,camera.location,(camera.matrix_world.to_3x3()@corner).normalized())
            print("corner",corner,cast[0],cast[4].name if cast[0] else None)
    scene.render.filepath=str((scratch if testing else deliverable)/(name+"-eniac.png" if testing else name+"-master.png"))
    if not testing and name=="expanded":
        bpy.context.preferences.filepaths.save_version = 0
        bpy.ops.wm.save_as_mainfile(filepath=str(deliverable/"eniac-studio.blend"),compress=True)
    bpy.ops.render.render(write_still=True)






