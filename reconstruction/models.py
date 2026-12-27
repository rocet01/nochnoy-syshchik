"""Запуск из reconstruction: blender -b -t 3 -P models.py"""
import bpy as b, os, math
from mathutils import Vector
from math import radians as rad
from pathlib import Path
art=Path(__file__).resolve().parent/'art'
art.mkdir(exist_ok=True)
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.engine='CYCLES';sc.cycles.samples=36;sc.cycles.use_denoising=False;sc.cycles.max_bounces=4
sc.world=b.data.worlds.new('Rain');sc.world.color=(.42,.45,.59)
sc.render.film_transparent=True;sc.render.image_settings.color_mode='RGBA';sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.render.resolution_x=64;sc.render.resolution_y=56
sc.render.filter_size=.72
sc.render.image_settings.file_format='PNG'
cam=b.data.cameras.new('Office');cam.type='ORTHO';cam.ortho_scale=64
C=b.data.objects.new('View',cam);sc.collection.objects.link(C);sc.camera=C
C.rotation_euler=(rad(48),0,0)
C.location=(0,-100,100*math.tan(rad(42))+28/math.cos(rad(42)))
cam.clip_end=400
def mat(n,col,metal=0,rough=.68,em=0):
 m=b.data.materials.new(n);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF')
 rgba=tuple((int(col[k:k+2],16)/255)**2.2 for k in (0,2,4))+(1,)
 p.inputs['Base Color'].default_value=rgba;p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 if em:p.inputs['Emission Color'].default_value=rgba;p.inputs['Emission Strength'].default_value=em
 return m
def source(name,pos,energy,size,color,kind='AREA'):
 l=b.data.lights.new(name,kind);l.energy=energy;l.color=color
 if kind=='AREA':l.shape='DISK';l.size=size
 else:l.shadow_soft_size=size
 obj=b.data.objects.new(name,l);sc.collection.objects.link(obj);obj.location=pos;obj.rotation_euler=(Vector((0,10,12))-obj.location).to_track_quat('-Z','Y').to_euler()
 return obj
source('Moon',(28,50,80),51000,46,(.53,.68,1))
source('Street',(-46,-55,74),65000,54,(1,.72,.52))
oak=mat('Walnut','89503b');d=mat('Mahogany','482328');edge=mat('Veneer','ac6c47');blk=mat('Bakelite','1d1923');br=mat('Brass','d1a462',.55,.42);cloth=mat('Felt','285049');leather=mat('Leather','693139');w=mat('Paper','dfca9e');iv=mat('Ivory','f2dfb6');red=mat('Seal','9e3829');blue=mat('Blue','40485e');green=mat('Glass','187257',.14,.33);bulb=mat('Lamp','ffbd64',0,.7,2)
def shape(o,size,m,r=0,a=0):
 o.scale=[i/2 for i in size];o.rotation_euler.z=rad(a);o.data.materials.append(m)
 if r:
  for v in o.data.vertices:
   for j in range(3):v.co[j]*=o.scale[j]
  o.scale=(1,1,1);mod=o.modifiers.new('Edges','BEVEL');mod.width=r;mod.segments=3
 return o
def box(x,y,z,X,Y,Z,m,r=0,a=0):
 b.ops.mesh.primitive_cube_add(size=2,location=(x,y,z));return shape(b.context.object,(X,Y,Z),m,r,a)
def cyl(x,y,z,D,H,m,r=0):
 b.ops.mesh.primitive_cylinder_add(vertices=24,radius=1,depth=2,location=(x,y,z));return shape(b.context.object,(D,D,H),m,r)
def oval(x,y,z,X,Y,Z,m):
 b.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,location=(x,y,z));return shape(b.context.object,(X,Y,Z),m)
def drawer(x,y,z,W,H):
 box(x,y,z,W,.9,H,oak,.26);box(x,y-.48,z,W-2,.35,H-1.6,d,.14);box(x,y-.65,z,W-3,.35,H-2.6,oak,.12)
 box(x,y-1,z,5,1.2,1.3,br,.36)
def foot(x,y):
 cyl(x,y,1,2.4,2,d);cyl(x,y,2,3,.8,br);cyl(x,y,4,2.4,4,oak)
def render(key):
 if key in ["desk","sofa","wardrobe","lamp","bookshelf","shelf"]:
  group=b.data.collections.new(key);b.context.scene.collection.children.link(group);group.hide_render=True
  for obj in list(sc.objects):
   if obj.type=="MESH" and obj.users_collection[0]==sc.collection:
    dup=obj.copy();group.objects.link(dup);dup.location.x+=["desk","sofa","wardrobe","lamp","bookshelf","shelf"].index(key)*68
 sc.render.filepath=str(art/(key+'.png'));b.ops.render.render(write_still=True)
def clear():
 for o in list(sc.objects):
  if (o.type=='MESH' and o.users_collection[0]==sc.collection) or o.name.startswith('Glow'):b.data.objects.remove(o,do_unlink=True)
def pedestal(x,Y=24):
 for dy in [2,Y-2]:
  for dx in [-6,6]:foot(x+dx,dy)
 box(x,Y/2,11,16,Y,17,d,.55)
 for z in [6.8,14.7]:drawer(x,-.1,z,14,7)
 for dx in [-7,7]:box(x+dx,-.6,11,1.1,1,16,edge,.24)
 box(x,Y/2,3,17,Y+1,1.8,oak,.36)
def table():
 for x in [-18,18]:pedestal(x)
 drawer(0,0,16.3,19,6)
 box(0,13,20,58,27,2,d,.35);box(0,13,21.6,60,28,2,oak,.54)
 box(0,13,22.58,57,25,.15,edge);box(0,13,22.68,56,24,.15,oak)
 box(-1,13,22.86,32,19,.25,br);box(-1,13,23,31,18,.2,cloth)
 for j in range(3):box(-6,13,23.24+j*.26,12,14,.25,[d,edge,w][j],0,11-j*9)
 for j in range(4):box(-6,17-j*2.1,23.95,8-j%2*2,.7,.1,d,0,-7)
 cyl(-4,8.6,24,2.2,.3,red)
 box(5,14,23.3,7,9,.35,iv,0,-12);box(5,14,23.55,5,7,.2,blue,0,-12);oval(5,15,23.8,2.7,3,.4,d)
 box(8,7.5,23.7,10,1,.8,blk,.15,-21)
 # Telephone
 box(21,13,24.3,11,11,3,blk,1.2)
 cyl(21,12,26,6,.6,br);cyl(21,12,26.4,4,.5,blk);cyl(21,12,26.7,2,.4,w)
 for i in range(9):cyl(21+2.55*math.sin(i*.68),12+2.55*math.cos(i*.68),26.5,.87,.3,d)
 for x in [16.7,25.3]:cyl(x,17,28,2,5,blk);oval(x,17,30,4,4,4,blk)
 box(21,17,31,9,2.8,2.4,blk,.85)
 # Banker lamp
 cyl(-21,13,23.6,8,1.6,br,.5);cyl(-21,13,24.5,5,1,d);cyl(-21,13,30,1.25,12,br)
 box(-21,13,35,13,6,6,green,2.6);box(-21,13,33.2,13,6,.7,br,.2)
 for x in [-27,-15]:oval(x,13,34.8,1.6,1.8,2,br)
 render('desk_off')
 box(-21,12,32.6,11,5,.65,bulb,.25)
 source('Glow',(-20,10,31),800,2,(1,.58,.23),'POINT');render('desk')
table()
clear()
hide=mat('Oxblood','823741');cord=mat('Seams','ab6653')
for i in [-1,1]:
 for j in [3,15]:foot(i*20,j)
box(0,9,4,46,16,5,d,1)
box(0,9,5,45,17,4,leather,1)
box(0,17,13,46,6,17,leather,2.4)
for x in range(-18,19,6):
 for z in [12,17]:
  box(x,14,z,6.15,4,5.4,hide,1.9)
  oval(x,11.9,z,1.2,.7,1.2,d)
for x in [-12,0,12]:
 box(x,7,8,11.95,13,4,hide,1.6)
 box(x,.5,8,10,.4,.45,cord,.15)
for i in [-1,1]:
 x=i*21
 box(x,9,9,6,18,11,leather,2)
 box(x,9,14,7,18,6,hide,2.8)
 for z in [6,9,12,15]:oval(x,.3,z,1,1,1,br)
box(-14,10,12,8,5,7,cloth,1.8,-13).rotation_euler.x=-.34
box(20,7,17,7,10,1,blue,.45)
for y in [4,5,10]:box(20,y,17.55,7,.55,.18,w)
box(23.6,7,11,1,10,13,blue,.4)
render('sofa')
clear()
for x in [-14,14]:foot(x,3)
box(0,8,24,32,13,43,d,.7)
for z,W in [(3,33),(45,33),(47,35)]:box(0,8,z,W,15,2,oak,.5)
for x in [-15,15]:box(x,1,24,2,2,41,edge,.4)
drawer(0,1.6,7,27,6)
for x in [-7,7]:
 box(x,1,27,13.4,2,33,oak,.35)
 for z,H in [(18,11),(34,16)]:
  box(x,0,z,10.5,1,H,d,.33);box(x,-.3,z,8,1,H-2,oak,.3)
 oval(x*.32,-.4,25,1.8,2,2.5,br)
render('wardrobe')
clear()
cyl(0,6,1,12,2,blk,.65);cyl(0,6,2,8,1,br,.4);cyl(0,6,18,1.6,32,br)
for z in [4,24,39]:oval(0,6,z,3,3,4,br)
for key,m in [('lamp_off',oak),('lamp',mat('Linen','d28348',0,.8,.58))]:
 b.ops.mesh.primitive_cone_add(vertices=12,radius1=8,radius2=4.5,depth=11,location=(0,6,33))
 shade=b.context.object;shade.data.materials.append(m)
 cyl(0,6,27.5,16,.8,d);cyl(0,6,38.5,9,.75,br)
 render(key);b.data.objects.remove(shade,do_unlink=True)
clear()
import random
rng=random.Random(12)
for key in ['bookshelf','shelf']:
 box(0,11,25,39,2,46,blk)
 for x in [-18,18]:box(x,6,25,2.8,12,45,oak,.45)
 for z in [2,12,23,34,46,48]:box(0,6,z,40,12,1.8,oak,.4)
 for x in [-8,8]:drawer(x,1,7,15.8,8)
 for z in [13,24,35]:
  x=-16
  while x<14:
   W=rng.choice([2,3,4] if key=='bookshelf' else [6,8]);H=rng.choice([7,8,9])
   if x+W>17:break
   box(x+W/2,5,z+H/2,W-.2,7,H,rng.choice([blue,oak,cloth,leather,d,edge]),.3)
   box(x+W/2,1.4,z+H-2,W-.5,.3,.65 if key=='bookshelf' else 2,w)
   x+=W
 render(key);clear()
for group in sc.collection.children:group.hide_render=False
sc.camera.location.x=170;cam.ortho_scale=420;sc.render.resolution_x=2100;sc.render.resolution_y=480
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=str(art/'office.blend'),compress=True)
