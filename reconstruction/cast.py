"""blender -b -t 4 -P cast.py
Orthographic character sheets. Shader encodes material slot and light intensity.
"""
import bpy as b,bmesh,math,json
from mathutils import Matrix,Vector
from math import sin,cos,pi
from pathlib import Path
art=Path(__file__).resolve().parent/'art'
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=1;sc.cycles.use_denoising=False
sc.render.film_transparent=True;sc.render.filter_size=.02
sc.view_settings.view_transform='Raw'
sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.file_format='PNG'
cam=b.data.cameras.new('Sprites');cam.type='ORTHO'
C=b.data.objects.new('Camera',cam);sc.collection.objects.link(C);sc.camera=C;C.rotation_euler.x=pi/2
slots=[]
for k,name in enumerate('Fur Skin Hair Linen Ink Brass Wine Boots Blush Slate Trim'.split()):
 m=b.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;link=m.node_tree.links.new
 geom=n.new('ShaderNodeNewGeometry');dot=n.new('ShaderNodeVectorMath');dot.operation='DOT_PRODUCT'
 dot.inputs[1].default_value=(-.49,-.48,.72);link(geom.outputs['Normal'],dot.inputs[0])
 v=n.new('ShaderNodeMath');v.operation='MULTIPLY_ADD';v.inputs[1].default_value=.49;v.inputs[2].default_value=.55;link(dot.outputs['Value'],v.inputs[0])
 col=n.new('ShaderNodeCombineXYZ');col.inputs[0].default_value=(k+1)/16;link(v.outputs[0],col.inputs[1]);col.inputs[2].default_value=.25
 em=n.new('ShaderNodeEmission');link(col.outputs[0],em.inputs[0]);link(em.outputs[0],n.get('Material Output').inputs[0]);slots.append(m)
cache={};index={}
def tile(key,angle=0):
 global origin,rot,group
 i=len(index);index[key]=i
 origin=Vector((i%16*32+16,0,-32*(i//16+1)))
 rot=Matrix.Rotation(angle,3,'Z')
 group=b.data.collections.new(key);sc.collection.children.link(group)
def piece(kind,x,y,z,w,d,h,k=0,a=0):
 if (kind,k) not in cache:
  bm=bmesh.new()
  if kind=='o':bmesh.ops.create_uvsphere(bm,u_segments=12,v_segments=8,radius=.5)
  elif kind=='b':
   bmesh.ops.create_cube(bm,size=1)
   bmesh.ops.bevel(bm,geom=list(bm.edges),offset=.18,segments=2,affect='EDGES')
  else:bmesh.ops.create_cone(bm,cap_ends=True,segments=12,radius1=.5,radius2=.5 if kind=='c' else .04,depth=1)
  mesh=b.data.meshes.new(kind);bm.to_mesh(mesh);bm.free();mesh.materials.append(slots[k])
  for p in mesh.polygons:p.use_smooth=kind=='o'
  cache[kind,k]=mesh
 obj=b.data.objects.new(slots[k].name,cache[kind,k]);group.objects.link(obj)
 obj.location=origin+rot@Vector((x,y,z));obj.rotation_euler=(rot@Matrix.Rotation(a,3,'Y')).to_euler();obj.scale=(w,d,h)
 return obj
def O(*p):piece('o',*p)
def B(*p):return piece('b',*p)
def T(*p):piece('t',*p)
def D(*p):piece('c',*p)
# walking, settling and resting
heads=[]
for i in range(15):
 heads.append([])
 for f in range(6):
  tile('p%d.%d'%(i,f))
  t=[0,1,0,-1,.42,0][f];nap=f==5
  tiny=i in [9,11,12,13];bird=i in [8,14]
  x=0 if bird else 3 if tiny else 4
  z=[9,9,9,8,7,3,9,6,11,5,8,5,6,8,9][i]-(2 if nap else 0)+(.6 if f in [1,3] else 0)
  if i==4:x=-2;z=6
  heads[i].append([x,round(z)])
  if i==5:
   O(0,0,3,8,3,4);B(-4,0,3,2,1,4-t,10,.23*t);O(2.4,-1.4,3.5,1.3,1,1.5,4);O(0,-1.45,2,5,1,1,3);T(0,0,5,3,1,2,10);continue
  if i==4:
   O(0,0,1.5,17,3,3,1);O(-2,0,6,11,6,11)
   for q in range(20):
    r=.3+q*.17;O(-2+cos(q*.5)*r,-3,6+sin(q*.5)*r,1.6,1,1.6,10)
   B(5,0,4,4,3,6,1)
   for j in [-1,1]:
    B(5+1.6*j,0,8,1,1,4+t,1,j*.18);O(5+2*j,0,10+t*.5,1.6,2,1.6,4)
   continue
  if bird:
   O(0,0,z*.48,10 if i==8 else 6,5,z)
   O(0,-2,z*.42,5,2,6,3)
   for j in [-1,1]:
    O(2*j,-1,1,3,3,1.8,5)
    if i==8 or nap:O(4*j,-1,6,3,4,8,10)
    else:
     for l in range(10):B(j*(3+l),1,z-2+l*(.26+t*.55),1.6,1,6-l%4,10 if l%4 else 0)
  else:
   low=tiny or i==7
   leg=1 if nap else 2 if low else 4
   for j in [-1,1]:
    for q in [-1,1]:
     u=j*(2 if low else 4)+t*j*q*1.35;lift=max(0,t*j*q)
     B(u,q,leg*.5+lift+.55,2,2,leg+.35,0 if q<0 else 10,.32*t*j*q)
     O(u+.5,q,.8+lift,2.6,2,1.6,3 if i!=3 else 4)
   O(-1,0,leg+2,9 if low else 12,6,7)
   O(-1,-1,leg+.9,8,4,3,3)
   if i in [0,1,6,10,13]:
    for l in range(8):
     size=[2,2.7,0,0,0,0,5,0,0,0,4,0,0,6][i]
     u=-6-l*.75+l*l*.1 if i in [0,13] else -5-l*.94
     O(u,1,leg+1+l*(.45 if nap else 1.15 if i in [0,13] else .67)+t*l*.24,size,3,size,4 if i==10 and l%4<2 else 3 if l>5 and i!=13 else 0)
   if i==2:O(-6,0,6,4,4,4,3);O(-3,-2,4,6,4,7)
   if i==3:O(-7,1,7,3,2,2,8)
   if i==7:O(-4,-2,3,6,3,5,10)
   if i==9:
    for l in range(10):T(-6+l,0,6+sin(l*.34)*2,3,6,5,2 if l%2 else 10,-.44)
   if i==11:
    O(-2,0,6,12,7,9,10);B(-2,-3,3,12,2,1.6,5)
    for l in range(3):O(-6+4*l,-3,6,3.6,2,4,0)
  r=5.5 if i==8 else 3.4 if tiny else 4
  for j in [-1,1]:
   if i in [0,6,13,14,8]:T(x+j*r*.66,0,z+4,4,4,5,4 if i==6 else 0,j*.22)
   if i in [3,10,12]:O(x+j*2.7,0,z+3,3.5,2,3.8,8 if i!=10 else 4)
   if i==2:O(x+j*2,0,z+6,3,3,11,0,j*.21);O(x+j*2,-1,z+6,1.6,2,8,8,j*.21)
  O(x,0,z,r*2,6,7.6)
  if i==1:O(x-3,-2,z,4,3,8,2,-.18)
  if i==10:B(x,-3,z+.5,7,1,3,4)
  if bird or i==7:
   for j in [-1,1]:
    zz=z+(2.4 if i==7 else 0)
    O(x+j*2,-2.5,zz,4,2,4,3 if i==8 else 10)
    O(x+j*2,-4,zz,1.8,1,.9 if nap else 2.5,4)
   O(0 if bird else x,-3,z-1,2 if bird else 6,2,2 if bird else 1,5 if bird else 3)
  else:
   O(x+r-.7,-2,z-1,4.6,3,3,8 if i==3 else 3)
   O(x+r+.7,-3.3,z-.5,1.6,1,1.4,4)
   O(x+1.35,-3.4,z+.65,2 if nap else 1.55,1,.9 if nap else 2.2,3 if i==10 else 4)
for n in range(1,9):
 tile('acc'+str(n))
 if n==1:
  for j in [-1,1]:B(j*2,0,4,3,2,3,6,.22*j)
  O(0,-1,4,2,2,2,5)
 if n==2:D(0,0,6,5,4,4,7);D(0,0,4,8,5,1,4);D(0,0,5,5.3,5,1,5)
 if n==3:O(-.6,0,5,8,4,3,6,.21);B(0,0,7,1,1,1,5)
 if n==4:B(0,0,4,7,3,2.4,6);B(-1.5,0,2,2,2,4,6,-.3)
 if n==5:B(0,0,4,7,3,6,9);B(0,-2,4,1,1,5,5)
 if n==6:T(0,0,3.8,7,4,6,5,pi)
 if n>=7:
  if n==7:B(0,0,4,5,1,1,4)
  for j in ([-1,1] if n==7 else [1]):
   O(j*2,-1,4,3.7,1,3.7,4 if n==7 else 5);O(j*2,-2,4,2,1,2,9)
for a in range(5):
 angle=a*pi/4
 for kind in ['coat','suit','dress','sport','block','visor']:
  for f in range(13):
   tile(kind+str(a)+'.'+str(f),angle)
   t=[0,0,.68,1,.62,0,-.68,-1,-.62,0,0,0,0][f];sit=f==9;rise=int(f in [1,4,5,8])
   for j in [-1,1]:
    swing=j*t;lift=max(0,1.8*swing)
    x=j*(2.8 if sit else 2.45);y=-3*swing
    B(x,y*.5,7+lift,3,3,8,7,.05*swing)
    if sit:B(x,-2,9,4,6,3,7)
    B(x,y-1,4+lift,3.1,5,2.4,4)
   if kind=='visor':
    B(0,0,17,12,10,19,0);B(0,5,16,8,5,12,10)
    B(0,-5,21,10,4,6,4);B(0,-6,21,9,3,5,9);B(-1,-8,22,4,1,1.5,3);continue
   bottom=10 if sit or kind in ['sport','suit'] else 6 if kind=='dress' else 8
   top=18+rise
   B(0,0,(bottom+top)/2,9,6,top-bottom,0)
   if kind=='dress':D(0,0,9,11,7,5)
   if kind in ['coat','dress']:
    B(0,-3,top-2,4,1,4,3);B(0,-4,top-2,1.6,1,4,6)
    for j in [-1,1]:
     B(j*2.35,-3.4,top-2,2,1.6,5,0,j*.48)
     B(j*2.5,-3,11+rise,2,1,1,10)
    B(0,0,12.5+rise,9.5,6.6,1.3,10);B(0,-3.6,12.5+rise,2,1,1.3,5)
    B(0,3,16+rise,8,1,2,10)
   else:
    B(0,-3,14+rise,1,1,8,10);B(2,-3,16+rise,2,1,2,3)
    if kind=='suit':B(0,0,12+rise,10,7,2,7)
   for j in [-1,1]:
    reach=(f-9)*1.6 if f>9 and j<0 else 0
    y=2.8*j*t-reach-(3 if sit else 0);z=top-6+abs(y)*.69
    B(5*j,y/2,(z+top)/2,3,4,top-z+1.6,0).rotation_euler.rotate_axis('X',y/7)
    O(j*(3.6 if sit else 5),y,z-.7,3,3,3,1)
    if kind=='sport':B(j*6.4,y/2,top-2,1,2,5,3)
 for hs in ['bun','braids','pony','messy','side','pomp','mullet','short','long','bob','curly','bald','buzz','block','bear','cat','fox','bunny','chick']:
  tile(hs+str(a),angle)
  beast=hs in ['bear','cat','fox','bunny','chick']
  B(0,0,22,9,8,9,0 if beast else 1)
  if beast:
   for j in [-1,1]:
    if hs!='chick':O(j*3,0,26,3.5,3,9 if hs=='bunny' else 4)
   O(0,-4,20,6,3,3,5 if hs=='chick' else 3);O(0,-6,21,2,2,2,4)
  else:
   if hs!='bald':
    B(0,1.7,23,9.5,6,8,2);B(0,0,25,9.5,8.5,2 if hs=='buzz' else 4,2)
    if hs in ['long','bob','curly']:
     for j in [-1,1]:B(j*4,0,22,2.6,8,10,2)
     B(0,3.6,21,10,3,15 if hs=='long' else 9,2)
    if hs=='bun':O(0,2,27,6,6,5,2)
    if hs=='side':B(-2,-4,24,5,2,2,2,.2)
    if hs=='pony':O(0,5,21,5,5,10,2)
    if hs=='pomp':O(0,-2,27,8,7,5,2)
    if hs=='mullet':B(0,4,19,8,4,7,2)
    if hs=='braids':
     for j in [-1,1]:
      for l in range(5):O(j*4,-2,23-l*2,2.7,3,3,2)
      B(j*4,-2,15,3,3,1,3)
    if hs in ['curly','messy']:
     for j in range(-2,3):O(j*2,-3,25+(j%2 if hs=='messy' else 0),4,4,4,2)
   O(0,-4.1,21,1.9,2,2,1);B(0,-4,19.5,3,1,.85,2)
   for j in [-1,1]:B(j*2,-4,23.2,2.5,1,.9,2)
  for j in [-1,1]:O(j*2,-4.2,21.6,1.5,1,2,4)
 for hat in ['straw','ranger','crown','mask','maid','toque','fedora','tophat','flat','beret','deer','wiz','cap','ushanka']:
  tile(hat+str(a),angle)
  if hat=='mask':
   B(0,-4,21,10,3,9)
   for j in [-1,1]:O(j*2,-6,22,2,2,2,4)
   continue
  if hat=='maid':
   for j in range(-2,3):O(j*2,-2,27-abs(j),3,3,3,3)
   continue
  if hat=='crown':
   D(0,0,25,11,9,2,5)
   for j in [-1,0,1]:T(j*4,-3,28,3,3,5,5)
   continue
  if hat=='toque':
   D(0,0,26,10,9,4,3)
   for j in [-1,0,1]:O(j*3,0,29,6,7,5,3)
   continue
  if hat=='straw':D(0,0,24,16,15,1.5)
  if hat=='ranger':O(0,-5,26,2,2,2,5)
  if hat=='wiz':T(0,0,28,10,9,8);O(2,-2,28,1.5,1,2,5)
  elif hat in ['flat','beret','deer','cap']:O(-1 if hat=='beret' else 0,0,26,12,10,5,0,.18)
  else:B(0,0,28 if hat=='tophat' else 26.6,10,9,7 if hat=='tophat' else 5)
  D(0,0,25,10.5,10,1.6,10)
  if hat not in ['ushanka','beret']:D(0,-1,24.3,14 if hat!='flat' else 11,13,1.3,0 if hat!='cap' else 4)
  if hat in ['deer','ushanka']:
   for j in [-1,1]:B(j*4.8,0,24,2,6,6,10)
  if hat=='cap':O(0,-5,26,2,2,2,5)
  if hat=='fedora':B(0,0,29,5,4,1,10)
rows=(len(index)+15)//16
sc.render.resolution_percentage=100;sc.render.resolution_x=1024;sc.render.resolution_y=rows*64
cam.ortho_scale=max(rows,16)*32;C.location=(256,-100,-rows*16)
sc.render.filepath=str(art/'cast.png');sc.render.dither_intensity=0
(art/'cast.json').write_text(json.dumps([index,heads]))
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=str(art/'cast.blend'),compress=True)
b.ops.render.render(write_still=True)
