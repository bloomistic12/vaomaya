import bpy as b, math as m, os, sys
from math import sin,cos,pi
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.engine='CYCLES'
sc.cycles.samples=12
sc.cycles.use_denoising=False
sc.cycles.max_bounces=4
sc.render.resolution_x=sc.render.resolution_y=384
sc.render.resolution_percentage=100
sc.render.film_transparent=True
sc.render.image_settings.file_format='PNG'
sc.view_settings.view_transform='AgX'
sc.view_settings.look='AgX - Medium High Contrast'
sc.world=b.data.worlds.new("Sky");sc.world.color=(.52,.45,.52)
def mat(name,c,met=0,r=.42,glow=0):
 a=b.data.materials.new(name);a.use_nodes=True
 p=a.node_tree.nodes.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*c,1)
 p.inputs['Roughness'].default_value=r;p.inputs['Metallic'].default_value=met
 if glow:
  p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=glow
 return a
skin=mat('amber',(.66,.285,.147)); blush=mat('rose',(.65,.215,.12))
hair=mat('espresso',(.031,.009,.016),.04,.35);strand=mat('chestnut',(.071,.019,.02),.1,.4)
ink=mat('black',(.009,.001,.01));lip=mat('berry',(.39,.023,.028)); red=mat('ruby',(.58,.006,.015),.2,.22)
gold=mat('gold',(.98,.52,.085),.73,.23,.1);light=mat('nectar',(1,.77,.29),.36,.22,.32);silk=mat('jade',(.012,.22,.163),.18,.3);aqua=mat('sea',(.037,.38,.28),.2,.28);deep=mat('pine',(.006,.092,.092),.15,.33);plum=mat('silk',(.221,.022,.161),.13,.34)
wing=mat('mint',(.18,.64,.48),.29,.31,.11);wing2=mat('opalescent',(.51,.32,.65),.22,.33,.14)
pearl=mat('pearl',(1,.87,.63),.14,.2,.25)
silk=mat('moon silk',(.82,.91,1),.21,.31)
aqua=mat('opal',(.22,.72,.69),.28,.24)
plum=mat('ivory',(.95,.79,.51),.28,.36)
wing=mat('frost',(.32,.72,.96),.12,.27,.32)
wing2=mat('violet',(.63,.45,.92),.18,.24,.29)
shine=mat('halo',(1,.53,.08),.45,.24,1.28)
white=mat('glint',(1,.96,.85),.03,.28,1.4)
irisTone=mat('iris',(.058,.025,.014),.07,.2)
par=None
def finish(o,ma):
 o.data.materials.append(ma)
 if par:o.parent=par
 if o.type=='MESH':
  for f in o.data.polygons:f.use_smooth=True
 return o
def ell(x,y,z,w,d,h,ma,rot=0):
 b.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=20,location=(x,y,z))
 o=b.context.object;o.scale=(w,d,h);o.rotation_euler[1]=rot
 return finish(o,ma)
def bead(x,y,z,r,ma=gold):return ell(x,y,z,r,r,r,ma)
def line(points,r,ma,sizes=None,closed=False):
 c=b.data.curves.new('line','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=3;c.resolution_u=12;c.use_fill_caps=True
 sp=c.splines.new('BEZIER');sp.bezier_points.add(len(points)-1);sp.use_cyclic_u=closed
 for i,(p,v) in enumerate(zip(sp.bezier_points,points)):
  p.co=v;p.handle_left_type=p.handle_right_type='AUTO'
  if sizes:p.radius=sizes[i]
 o=b.data.objects.new('filament',c);sc.collection.objects.link(o);return finish(o,ma)
def mesh(v,f,ma):
 d=b.data.meshes.new('mesh');d.from_pydata(v,[],f);d.update();o=b.data.objects.new('form',d);sc.collection.objects.link(o);return finish(o,ma)
def loft(rows,ma):
 n=48;v=[];f=[]
 for i,(z,y,xr,yr) in enumerate(rows):
  for j in range(n):
   a=j*2*pi/n;v.append((xr*sin(a),y-yr*cos(a),z))
   if i:
    k=i*n+j;l=i*n+(j+1)%n;f.append((k-n,l-n,l,k))
 o=mesh(v,f,ma);sub=o.modifiers.new('soft','SUBSURF');sub.levels=2;sub.render_levels=2
 return o
def circ(x,y,z,w,d,r,ma):
 line([(x+w*cos(a*pi/8),y+d*sin(a*pi/8),z) for a in range(16)],r,ma,closed=True)
par=b.data.objects.new('head',None);sc.collection.objects.link(par)
par.scale=(.575,.61,.662);par.location.z=.027
# swept hair, bun and face
ell(0,.145,.76,.686,.61,.818,hair)
for r in [.696]:
 line([(r*cos(t*pi/16),.09+r*sin(t*pi/16),1.76+.11*sin(t*pi/16)) for t in range(32)],.014,shine,closed=True)
for i in range(16):
 t=i*pi/8;bead(.69*cos(t),.09+.69*sin(t),1.76+.11*sin(t),.016,white)
for side in (-1,1):
 for k in range(5):
  line([(side*.43,.24,1.08),(side*(.56+k*.066),.22,.32),(side*(.77+k*.073),.25,-.36),(side*(.85+k*.08),.22,-.85),(side*(.99+k*.095),.18,-1.13+.052*k),(side*(1.12+k*.057),.14,-1.68+.108*k)],.124,strand if k%2 else hair,[1,1.1,.98,.8,.51,.02])
loft([(-.015,-.17,.01,.01),(.042,-.205,.148,.218),(.165,-.123,.304,.355),(.36,-.053,.454,.468),(.57,-.03,.57,.538),(.89,0,.6,.56),(1.19,0,.49,.49),(1.39,.01,.04,.04)],skin)
for s in [-1,1]:
 def curve(pts,r,ma,w=None):return line([(s*x,y,z) for x,y,z in pts],r,ma,w)
 # hairline and locks
 for j in range(5):
  curve([(0,-.28,1.27+j*.04),(.19,-.449+j*.01,1.12+j*.052),(.48+j*.018,-.365+j*.054,.953+j*.054),(.61+j*.02,-.143+j*.06,.61),(.636+j*.027,.045+j*.057,.13),(.7+j*.045,.14,-.42),(.613+j*.075,.112,-.87)],.137,hair if j!=2 else strand,[.96,1,1,1,.94,.9,.1])
 curve([(.455,-.4,.94),(.595,-.34,.76),(.542,-.325,.31),(.648,-.324,.052),(.59,-.36,-.17)],.046,strand,[.4,1,.6,.45,.02])
 # ear, earring and flowers
 curve([(.5,-.015,.33),(.643,-.06,.445),(.803,.005,.682)],.115,skin,[.61,.83,.025])
 bead(.616*s,-.241,.305,.059,gold);bead(.616*s,-.242,.293,.034,pearl)
 ell(s*.616,-.242,.153,.071,.06,.109,gold);ell(s*.616,-.298,.15,.046,.028,.073,aqua)
 bead(s*.616,-.242,.038,.032,pearl)
 # arched brows
 curve([(.086,-.559,.724),(.22,-.536,.772),(.35,-.465,.79),(.466,-.367,.744)],.021,hair,[.24,1,.78,.06])
 eye=ell(s*.248,-.505,.602,.166,.048,.091,pearl);eye.rotation_euler.z=s*.46;eye.rotation_euler.y=-s*.10
 iris=ell(s*.238,-.545,.607,.087,.036,.089,irisTone);iris.rotation_euler.z=s*.39
 ell(s*.236,-.574,.616,.055,.018,.062,ink)
 bead(s*.236-.026,-.592,.642,.020,white)
 bead(s*.236+.029,-.59,.592,.009,white)
 curve([(.086,-.563,.569),(.173,-.568,.663),(.276,-.539,.689),(.383,-.47,.654),(.474,-.404,.706)],.021,ink,[.08,.76,1.02,.94,.03])
 curve([(.095,-.558,.57),(.228,-.548,.515),(.328,-.496,.54),(.425,-.435,.636)],.009,strand,[.02,.43,.62,.92])
 for j in range(3):
  curve([(.346+j*.026,-.50+j*.016,.661),(.419+j*.03,-.467+j*.017,.732-j*.009)],.011,ink,[1,.01])
 # diadem
 curve([(0,-.59,1.04),(.234,-.62,1.16),(.44,-.546,1.12),(.636,-.38,.964)],.018,light)
 curve([(0,-.59,1.04),(.169,-.635,1.31),(.315,-.608,1.207),(.518,-.487,1.257),(.636,-.38,.964)],.014,gold)
 curve([(0,-.59,1.04),(.127,-.564,1.233),(0,-.51,1.537)],.017,shine)
 for j in range(4):
  x=.17+.105*j;bead(s*x,-.638+x*x*.57,1.105+.036*sin(j),.021,pearl)
 bead(.517*s,-.496,1.256,.037,white)
 ell(.324*s,-.61,1.19,.038,.034,.065,aqua,s*.38)
# sculpted narrow bridge
loft([(.347,-.529,.003,.006),(.364,-.537,.042,.051),(.397,-.549,.052,.087),(.428,-.55,.038,.07),(.573,-.551,.03,.027),(.717,-.525,.048,.026)],skin)
for side in [-1,1]:
 ell(side*.043,-.542,.37,.02,.025,.016,skin)
 line([(0,-.508,.239),(side*.052,-.507,.252),(side*.116,-.482,.235),(side*.167,-.444,.257)],.02,lip,[.66,.95,.62,.025])
line([(-.16,-.445,.25),(-.093,-.483,.217),(0,-.503,.208),(.093,-.483,.217),(.16,-.445,.25)],.021,lip,[.01,.73,1,.73,.01])
bead(0,-.58,.77,.027,red)
ell(0,-.57,1.279,.083,.037,.178,gold);ell(0,-.601,1.28,.059,.029,.139,aqua)
bead(0,-.601,1.51,.04,white);bead(0,-.591,1.021,.043,pearl)
par=None
# torso, necklace
loft([(-.28,0,.24,.17),(-.19,0,.162,.125),(-.135,0,.112,.12),(.035,0,.121,.135),(.14,0,.16,.13)],skin)
loft([(-1.29,0,.01,.01),(-1.11,0,.4,.31),(-.81,0,.335,.264),(-.61,0,.475,.314),(-.339,0,.54,.278),(-.21,0,.363,.195),(-.173,0,.19,.179)],silk)
circ(0,0,-.205,.26,.208,.026,gold)
for i in range(19):
 a=(i-9)*.124;bead(.462*sin(a),-.303*cos(a)-.039,-.29-.195*cos(a)**3,.03,pearl)
for s in [-1,1]:
 def curve(pts,r,ma,w=None):return line([(s*x,y,z) for x,y,z in pts],r,ma,w)
 ell(.478*s,0,-.398,.145,.201,.184,plum,-s*.35)
 if s==1 and sys.argv[-1]=="p":
  curve([(.48,-.12,-.38),(.88,-.46,-.523),(1.38,-.61,-.25)],.124,skin,[1.18,.92,.58])
  ell(1.455,-.61,-.22,.134,.081,.075,skin,1.22)
  curve([(1.47,-.61,-.19),(1.71,-.61,-.117)],.035,skin,[1,.6])
  for k in range(3):ell(1.531,-.657,-.21-.035*k,.073,.033,.028,skin,1.36)
  for k in range(3):ell(1.29+k*.04,-.61,-.29+k*.021,.108,.106,.028,gold if k!=1 else plum,-1.08)
  curve([(1.63,-.62,-.137),(1.93,-.62,-.05)],.017,gold)
  bead(1.93,-.62,-.05,.07,light)
 else:
  curve([(.48,-.05,-.4),(.72,-.26,-.81),(1.1,-.4,-.99)],.114,skin,[1.18,.91,.54])
  ell(s*1.18,-.40,-1,.137,.08,.074,skin,s*1.36)
  for k in range(4):ell(s*(1.30-.013*k),-.44+.032*k,-1-.016*k,.115,.021,.023,skin,1.45)
  ell(s*1.17,-.44,-.934,.079,.052,.03,skin,1.1)
  for k in range(3):ell(s*(1.02+.035*k),-.392,-.96-.013*k,.094,.102,.024,gold if k!=1 else plum,s*1.19)
 curve([(.18,.025,-1.37),(.21,-.1,-1.97),(.19 if s==1 else .49,.1 if s==1 else .28,-2.62 if s==1 else -2.36)],.13,skin,[1.3,.99,.6])
 x,z,y=(.19,-2.62,.1) if s==1 else (-.49,-2.36,.28)
 ell(x+.035,y,z-.105,.093,.135,.217,silk,-.31)
 circ(x,y,z,.089,.095,.022,gold)
loft([(-1.96,0,.01,.01),(-1.82,0,.89,.51),(-1.59,0,.71,.41),(-1.18,0,.47,.33),(-.79,0,.333,.27)],deep)
for i in range(12):
 a=i*pi/6;v=[];f=[]
 for j in range(21):
  t=j/20;r=.347+.56*t**1.5
  for k in range(11):
   u=k/5-1;phi=a+u*.32*(1-t**6)
   R=r+.055*(1-u*u)*t
   v.append((R*sin(phi)-.26*t**3,-.79*R*cos(phi),-.84-(1.73-.38*cos(a))*t+.1*cos(3*a)*t))
   n=len(v)-1
   if k*j:f.append((n-12,n-11,n,n-1))
 mesh(v,f,aqua if i%2 else silk)
 line([v[j*11] for j in range(21)],.012,light)
 bead(*v[-1],.029,gold)
circ(0,0,-.86,.37,.30,.036,gold)
bead(0,-.326,-.87,.072,light)
# filigree wings, rotating around shoulder pivots
wings=[]
for side in [-1,1]:
 for upper in [True,False]:
  par=b.data.objects.new('wing pivot',None);sc.collection.objects.link(par);par.location=(side*.213,.375,-.473)
  wings.append((par,side,upper))
  def pt(t,u):
   span=sin(pi*t)**.84
   if upper:
    x=1.923*t+.25*span;z=1.78*t-.32*span;w=.72*sin(pi*t)**.64
   else:
    x=1.94*t;z=-.67*t+.146*span;w=.46*sin(pi*t)**.69
   return (side*(x-u*w*(.69 if upper else .1)),.243*(u*u-.55)*span+.13*sin(2*pi*t),z+u*w*(.75 if upper else 1))
  v=[pt(t/32,u/6) for t in range(33) for u in range(-6,7)]
  faces=[]
  for i in range(32):
   for j in range(12):
    k=i*13+j;faces.append((k,k+1,k+14,k+13))
  mesh(v,faces,wing if upper else wing2)
  for u in [-1,-.8,0,.8,1]:
   line([pt(i/16,u) for i in range(17)],.016 if abs(u)==1 else .009,gold if abs(u)==1 else light)
  for k in range(3):
   for s in [-1,1]:
    line([pt(.26+.17*k+.235*t/8,s*(t/8)**2*.8) for t in range(9)],.007,light)
  for i in range(6):
   bead(*pt(.425+i*.082,.897 if upper else -.896),.025,pearl)
  for k in range(6):
   t=.4+k*.086
   line([pt(t+.142*u/10,-.93+.78*u/10) for u in range(11)],.012,white)
   bead(*pt(t,-.92),.029,white)
  for k in range(3):
   x,y,z=pt(.54+k*.138,.46)
   line([(x-.056,y-.04,z),(x+.056,y-.04,z)],.011,white,[.7,.7])
   line([(x,y-.04,z-.086),(x,y-.04,z+.086)],.012,white)
   bead(x,y-.04,z,.031,white)
  bead(*pt(.98,0),.038,white)
  par=None
def point(o,target):
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def area(loc,power,size,col):
 b.ops.object.light_add(type='AREA',location=loc);o=b.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=col;point(o,(0,0,0))
area((-3,-4,5),540,4,(1,.84,.68));area((3,-3,1.4),220,3,(.78,.86,1));area((0,2,3),680,2,(1,.71,.41))
b.ops.object.camera_add(location=(0,-10,.74));sc.camera=b.context.object;sc.camera.data.type='ORTHO';sc.camera.data.ortho_scale=4.82;point(sc.camera,(0,0,-.687))
if 'close' in sys.argv:
 sc.camera.data.ortho_scale=1.63;point(sc.camera,(0,0,.5))
args=sys.argv[sys.argv.index('--')+1:]
for i in range(*map(int,args[:2])):
 for obj,s,up in wings:
  obj.rotation_euler.z=s*(.02+1.03*i/15)*(1 if up else .85)
  obj.rotation_euler.y=-s*(.135 if up else -.14)*i/15
 sc.render.filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)),'renders',args[-1]+'%02d.png'%i)
 b.ops.render.render(write_still=True)
