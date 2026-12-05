from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
import sys
U=list(range(0x20,0x7F))+list(range(0xA0,0x180))+list(range(0x400,0x530))+[0x2013,0x2014,0x2018,0x2019,0x201C,0x201D,0x201E,0x2026,0x2116,0x2022,0x20B8,0x2192,0x2190]
def sub(src,dst,family,style):
    f=TTFont(src)
    o=subset.Options(); o.layout_features=['kern','liga','calt','case','ccmp','locl','mark','mkmk']; o.flavor=None; o.name_IDs=['*']; o.notdef_outline=True
    s=subset.Subsetter(o); s.populate(unicodes=U); s.subset(f)
    return f
def rename(f,family,style):
    for r in f['name'].names:
        if r.nameID in (1,16): r.string=family
        elif r.nameID in (2,17): r.string=style
        elif r.nameID==4: r.string=family+' '+style
        elif r.nameID==6: r.string=(family+'-'+style).replace(' ','')
def inter(p0,c1,c2,p3):
    d1=(c1[0]-p0[0],c1[1]-p0[1]); d2=(c2[0]-p3[0],c2[1]-p3[1])
    den=d1[0]*d2[1]-d1[1]*d2[0]
    if abs(den)<1e-6: return None
    t=((p3[0]-p0[0])*d2[1]-(p3[1]-p0[1])*d2[0])/den
    k=(p0[0]+d1[0]*t,p0[1]+d1[1]*t)
    if t<0 or abs(k[0]-p0[0])+abs(k[1]-p0[1])>2000: return None
    return k
def blockify(f):
    gs=f.getGlyphSet(); cff=f['CFF '].cff; top=cff.topDictIndex[0]; cs=top.CharStrings
    for name in gs.keys():
        rp=RecordingPen(); gs[name].draw(rp)
        w=gs[name].width
        nom=getattr(cs[name].private,'nominalWidthX',0) or 0
        pen=T2CharStringPen(w-nom,gs)
        open_=False
        for op,args in rp.value:
            if op=='moveTo': pen.moveTo(args[0]); open_=True; cur=args[0]
            elif op=='lineTo': pen.lineTo(args[0]); cur=args[0]
            elif op in('curveTo','qCurveTo'):
                p0=cur; p3=args[-1]
                c1=args[0]; c2=args[-2] if len(args)>=2 else args[0]
                k=inter(p0,c1,c2,p3)
                if k is None: pen.lineTo(p3)
                else:
                    r=0.28
                    a=(k[0]+(p0[0]-k[0])*r,k[1]+(p0[1]-k[1])*r); bb=(k[0]+(p3[0]-k[0])*r,k[1]+(p3[1]-k[1])*r)
                    pen.lineTo(a); pen.lineTo(bb); pen.lineTo(p3)
                cur=p3
            elif op in('closePath','endPath'): pen.closePath(); open_=False
        c=pen.getCharString(private=cs[name].private, globalSubrs=cs[name].globalSubrs)
        cs[name]=c
import copy
b=sub('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf',None,'','')
blockify(b); rename(b,'Almaz Block','Regular'); b.flavor='woff'; b.save('almaz-block-v2.woff')
for src,fam,st,out in [('/usr/share/fonts/opentype/inter/Inter-Regular.otf','Inter','Regular','inter-regular.woff'),('/usr/share/fonts/opentype/inter/Inter-SemiBold.otf','Inter','SemiBold','inter-semibold.woff')]:
    f=sub(src,None,fam,st); f.flavor='woff'; f.save(out)
