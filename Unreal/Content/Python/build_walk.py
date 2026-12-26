"""Run in UnrealEditor via Tools/run.sh build. Generates only /Game/Walk."""

import json
from pathlib import Path

import unreal as ue

root = Path(ue.Paths.convert_relative_path_to_full(ue.Paths.project_dir()))
source = root / "SourceArt" / "Generated"
spec = json.loads((source / "walk.json").read_text())
library = ue.EditorAssetLibrary
tools = ue.AssetToolsHelpers.get_asset_tools()
levels = ue.get_editor_subsystem(ue.LevelEditorSubsystem)
actors = ue.get_editor_subsystem(ue.EditorActorSubsystem)
graph = ue.MaterialEditingLibrary
mp = ue.MaterialProperty
scene_path = "/Game/Walk/Kalakaua"
textures = {}
materials = {}


def require(result, label):
    if not result:
        raise RuntimeError(label)
    return result


def make_texture(key):
    if key in textures:
        return textures[key]
    name = "T_" + key
    folder = "/Game/Walk/Textures"
    src = spec["textures"][key]
    file = root.parent / "public" / "assets" / src if src else source / (key + ".png")
    require(file.is_file(), str(file))
    task = ue.AssetImportTask()
    for prop, value in dict(
        automated=True,
        destination_path=folder,
        destination_name=name,
        filename=str(file),
        save=False,
        replace_existing=True,
    ).items():
        task.set_editor_property(prop, value)
    tools.import_asset_tasks([task])
    items = task.get_objects()
    t = require(items[0] if items else None, "Texture import " + key)
    normal = key.endswith("Normal")
    masks = key.endswith(("ARM", "Rough", "Finish")) or key == "cutout"
    if normal or masks:
        t.set_editor_property("srgb", False)
        t.set_editor_property(
            "compression_settings",
            ue.TextureCompressionSettings.TC_NORMALMAP if normal else ue.TextureCompressionSettings.TC_MASKS,
        )
    if normal:
        t.set_editor_property("flip_green_channel", True)
    library.save_loaded_asset(t, False)
    textures[key] = t
    return t


def make_material(key, desc):
    mat = tools.create_asset("M_" + key, "/Game/Walk/Materials", ue.Material, ue.MaterialFactoryNew())
    require(mat, "Creating " + key)
    # Single face walls, foliage ribbons and glazing all need a back face.
    two = key.startswith("Facade") or key in (
        "Windows",
        "Wayfinding",
        "Hedge",
        "DistantPalm",
        "Counters",
        "Palm",
        "Calathea",
        "Fern",
        "Lane",
        "Pavers",
        "Ground",
        "Limestone",
        "Koa",
        "Porcelain",
    )
    mat.set_editor_property("two_sided", two)
    if desc.get("glass"):
        mat.set_editor_property("blend_mode", ue.BlendMode.BLEND_TRANSLUCENT)
        mat.set_editor_property(
            "translucency_lighting_mode", ue.TranslucencyLightingMode.TLM_SURFACE_PER_PIXEL_LIGHTING
        )
    elif "mask" in desc:
        mat.set_editor_property("blend_mode", ue.BlendMode.BLEND_MASKED)
    if desc.get("leaves"):
        mat.set_editor_property("shading_model", ue.MaterialShadingModel.MSM_TWO_SIDED_FOLIAGE)
    y = 0

    def node(cls, x=-860):
        nonlocal y
        expr = graph.create_material_expression(mat, cls, x, y)
        y += 160
        return expr

    def link(src, dest, pin, output=""):
        require(graph.connect_material_expressions(src, output, dest, pin), key + " " + pin)

    def out(src, dest, output=""):
        require(graph.connect_material_property(src, output, dest), key + " " + str(dest))

    def scalar(value):
        expr = node(ue.MaterialExpressionConstant)
        expr.set_editor_property("r", value)
        return expr

    def sample(tag):
        tex = make_texture(tag)
        expr = node(ue.MaterialExpressionTextureSample)
        expr.set_editor_property("texture", tex)
        if tag.endswith("Normal"):
            expr.set_editor_property("sampler_type", ue.MaterialSamplerType.SAMPLERTYPE_NORMAL)
        elif tag.endswith(("ARM", "Rough", "Finish")) or tag == "cutout":
            expr.set_editor_property("sampler_type", ue.MaterialSamplerType.SAMPLERTYPE_MASKS)
        return expr

    def multiply(a, b):
        mix = node(ue.MaterialExpressionMultiply, -420)
        link(a, mix, "A")
        link(b, mix, "B")
        return mix

    color = node(ue.MaterialExpressionVertexColor)
    if desc["tex"]:
        base = sample(desc["tex"])
        tinted = multiply(base, color)
        if "weight" in desc:
            lerp = node(ue.MaterialExpressionLinearInterpolate, -250)
            link(color, lerp, "A")
            link(tinted, lerp, "B")
            lerp.set_editor_property("const_alpha", desc["weight"])
            color = lerp
        else:
            color = tinted
    out(color, mp.MP_BASE_COLOR)
    if desc.get("leaves"):
        out(multiply(color, scalar(0.47)), mp.MP_SUBSURFACE_COLOR)
    if desc.get("emit"):
        strength = {"Lamps": 4800.0, "Wayfinding": 48.0, "Letters": 27.0, "Counters": 38.0}[key]
        out(multiply(color, scalar(strength)), mp.MP_EMISSIVE_COLOR)
    if "normal" in desc:
        out(sample(desc["normal"]), mp.MP_NORMAL)
    if "arm" in desc or "orm" in desc:
        packed = sample(desc.get("arm") or desc["orm"])
        out(packed, mp.MP_AMBIENT_OCCLUSION, "R")
        out(packed, mp.MP_ROUGHNESS, "G")
        if "orm" in desc:
            out(packed, mp.MP_METALLIC, "B")
    else:
        out(sample(desc["roughmap"]) if "roughmap" in desc else scalar(desc["rough"]), mp.MP_ROUGHNESS)
        out(scalar(desc["metal"]), mp.MP_METALLIC)
    if "mask" in desc:
        if desc["mask"] == "alpha":
            out(base, mp.MP_OPACITY_MASK, "A")
        else:
            out(sample(desc["mask"]), mp.MP_OPACITY_MASK, "R")
    if desc.get("glass"):
        effect = node(ue.MaterialExpressionLinearInterpolate, -220)
        link(scalar(0.115), effect, "A")
        link(scalar(0.76), effect, "B")
        link(node(ue.MaterialExpressionFresnel), effect, "Alpha")
        out(effect, mp.MP_OPACITY)
    graph.recompile_material(mat)
    require(library.save_loaded_asset(mat, False), "saving " + key)
    return mat


def spawn(kind, label, pos, rotation=None):
    o = actors.spawn_actor_from_class(kind, ue.Vector(*pos), rotation or ue.Rotator())
    require(o, label)
    o.set_actor_label(label)
    return o


def make_level():
    require(
        not library.does_asset_exist(scene_path),
        "A map already exists. Back up Content/Walk before rebuilding.",
    )
    require(levels.new_level(scene_path, False), "level creation")
    for key, desc in spec["materials"].items():
        materials[key] = make_material(key, desc)
    for item in spec["assets"]:
        name = item["name"]
        package = "/Game/Walk/" + ("Vehicles/" if item["dynamic"] else "Blocks/") + name
        path = source / "Blocks" / (name + ".wkm")
        mesh = require(ue.StreetImport.import_block(str(path), package, materials[item["material"]]), name)
        require(library.save_loaded_asset(mesh, False), "saving mesh " + name)
        if not item["dynamic"]:
            a = spawn(ue.StaticMeshActor, name, (0, 0, 0))
            comp = a.get_component_by_class(ue.StaticMeshComponent)
            comp.set_static_mesh(mesh)
            if item["material"] in ("Windows", "Lamps"):
                comp.set_editor_property("cast_shadow", False)
            a.set_folder_path("Kalakaua/" + item["material"])
    spawn(ue.SkyAtmosphere, "Pacific atmosphere", (0, 0, 0))
    sky = spawn(ue.SkyLight, "Skylight", (0, 0, 2000)).get_component_by_class(ue.SkyLightComponent)
    sky.set_mobility(ue.ComponentMobility.MOVABLE)
    sky.set_editor_property("real_time_capture", True)
    sky.set_intensity(1.18)
    sun = spawn(
        ue.DirectionalLight, "Afternoon sun", (0, 0, 6000), ue.Rotator(roll=0, pitch=-34.5, yaw=-42.8)
    ).get_component_by_class(ue.DirectionalLightComponent)
    sun.set_mobility(ue.ComponentMobility.MOVABLE)
    sun.set_editor_property("atmosphere_sun_light", True)
    sun.set_editor_property("light_source_angle", 1.1)
    sun.set_editor_property("dynamic_shadow_distance_movable_light", 15000.0)
    sun.set_editor_property("dynamic_shadow_cascades", 4)
    sun.set_intensity(47000.0)
    sun.set_light_color(ue.LinearColor(1.0, 0.86, 0.695, 1.0))
    for j, (x, y, z, power, radius) in enumerate(spec["lights"]):
        obj = spawn(ue.PointLight, "Window light %02d" % j, (x, y, z))
        obj.set_folder_path("Lighting")
        lamp = obj.get_component_by_class(ue.PointLightComponent)
        lamp.set_mobility(ue.ComponentMobility.MOVABLE)
        lamp.set_editor_property("intensity_units", ue.LightUnits.LUMENS)
        lamp.set_editor_property("attenuation_radius", float(radius))
        lamp.set_source_radius(14.0)
        lamp.set_light_color(ue.LinearColor(1.0, 0.735, 0.485, 1.0))
        lamp.set_intensity(power * 3.0)
        lamp.set_editor_property("cast_shadows", False)
    spawn(ue.PlayerStart, "Market sidewalk", (-6000, -945.8, 161.6), ue.Rotator(roll=0, pitch=5, yaw=-16))
    sky.recapture_sky()
    require(levels.save_current_level(), "saving level")
    ue.EditorLoadingAndSavingUtils.save_dirty_packages(True, True)
    (root / "Saved" / "SceneBuilt.txt").write_text(str(len(spec["assets"])) + " objects")
    ue.log("Waikiki scene saved to " + scene_path)


make_level()
