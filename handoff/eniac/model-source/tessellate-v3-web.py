import itertools
import json
from pathlib import Path
import sys
import math
runtime = Path(__file__).parent
sys.path.insert(0,str(runtime.parent/"covers-qa"/"cad-runtime"))
from OCP.BRep import BRep_Tool
from OCP.BRepAdaptor import BRepAdaptor_Surface
from OCP.BRepMesh import BRepMesh_IncrementalMesh
from OCP.IFSelect import IFSelect_RetDone
from OCP.STEPControl import STEPControl_Reader
from OCP.TopAbs import TopAbs_FACE, TopAbs_REVERSED, TopAbs_SOLID
from OCP.TopExp import TopExp_Explorer
from OCP.TopLoc import TopLoc_Location
from OCP.TopoDS import TopoDS
from OCP.gp import gp_Pnt, gp_Vec

source = Path.cwd()/"assets/work/portfolio-handoff/01_ENIAC/3D/Source/ENIAC_V3_Enclosure.step"
reader=STEPControl_Reader()
if reader.ReadFile(str(source)) != IFSelect_RetDone:
    raise RuntimeError("Unable to read the V3 Fusion STEP")
reader.TransferRoots()
assembly=reader.OneShape()
tessellation=BRepMesh_IncrementalMesh(assembly,.14,False,.25,True)
if not tessellation.IsDone():
    raise RuntimeError("STEP tessellation did not finish")

def siblings(shape,typ,convert):
    children=TopExp_Explorer(shape,typ)
    while children.More():
        yield convert(children.Current())
        children.Next()

def position(point):
    return [(point.X()-69)*.001, -(point.Z()-30)*.001, (point.Y()+7)*.001]

meshes=[]
for solid in siblings(assembly,TopAbs_SOLID,TopoDS.Solid_s):
    vertices,normals,faces=[],[],[]
    for face in siblings(solid,TopAbs_FACE,TopoDS.Face_s):
        where=TopLoc_Location()
        grid=BRep_Tool.Triangulation_s(face,where)
        if not grid:
            continue
        surface=BRepAdaptor_Surface(face,True)
        reverse=face.Orientation()==TopAbs_REVERSED
        base=len(vertices)
        for i in range(1,grid.NbNodes()+1):
            p=grid.Node(i).Transformed(where.Transformation())
            vertices.append(position(p))
            normal=None
            if grid.HasUVNodes():
                uv=grid.UVNode(i)
                loc, u, v=gp_Pnt(),gp_Vec(),gp_Vec()
                surface.D1(uv.X(),uv.Y(),loc,u,v)
                vector=u.Crossed(v)
                if vector.SquareMagnitude() > 1e-14:
                    vector.Normalize()
                    direction=-1.0 if reverse else 1.0
                    normal=[direction*vector.X(),-direction*vector.Z(),direction*vector.Y()]
            normals.append(normal)
        for i in range(1,grid.NbTriangles()+1):
            a,b,c=grid.Triangle(i).Get()
            if reverse:
                b,c=c,b
            faces.append([base+a-1,base+b-1,base+c-1])
    extent=[[round(f(p[k] for p in vertices),9) for k in range(3)] for f in (min,max)]
    dimensions=[extent[1][k]-extent[0][k] for k in range(3)]
    role="back_panel" if dimensions[1]<.027 else ("bottom_tray" if dimensions[2]<.032 else "main_body")
    print(role,len(faces),extent,flush=True)
    meshes.append(dict(role=role,vertices=vertices,triangles=faces,normals=normals))
if sorted(mesh["role"] for mesh in meshes) != ["back_panel","bottom_tray","main_body"]:
    raise RuntimeError("The V3 STEP must contain the three documented enclosure solids")
destination=runtime/"v3-web-tessellation.json"
destination.write_text(json.dumps(meshes,separators=(",",":")),encoding="utf-8")
