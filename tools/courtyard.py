"""Bake seamless flagstone and refracted light textures in metres, without source imagery."""
from pathlib import Path

import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1] / 'public/island'
rng = np.random.default_rng(2360)


def field(n, scale):
    a = rng.normal(size=(scale, scale))
    q = np.arange(n) * scale / n
    i = q.astype(int)
    f = q - i
    f = f*f*(3-2*f)
    def lerp(t):
        return (1-f)*t[:, i] + f*t[:, (i+1) % scale]
    return lerp(lerp(a).T)


def paving(n=1536, count=17):
    palette=np.array([[155,136,120],[176,145,125],[169,159,146],[197,171,144],
                      [130,122,118],[199,177,151],[146,121,106],[179,164,153]])
    colors=palette[rng.integers(len(palette),size=(count,count))]
    seeds=rng.uniform(.055,.945,(count,count,2))
    y,x=np.indices((n,n))*count/n
    for coord in (y,x):
        coord+=field(n,66)*.017+field(n,153)*.007+field(n,408)*.005
    i,j=np.floor(x).astype(int),np.floor(y).astype(int)
    first=np.full_like(x,10)
    second=first.copy()
    albedo=np.zeros((n,n,3))
    for u in range(-2,3):
        for v in range(-2,3):
            k,l=(i+u)%count,(j+v)%count
            d=np.hypot(x-i-u-seeds[k,l,0],y-j-v-seeds[k,l,1])
            mask=d<first
            second=np.minimum(second,np.maximum(d,first))
            first=np.minimum(first,d)
            albedo[mask]=colors[k[mask],l[mask]]
    edge=second-first
    bevel=np.clip((edge-.022)*19,0,1)
    albedo=albedo*bevel[:,:,None]+np.array([91,83,76])*(1-bevel[:,:,None])
    rough=field(n,21)*6+field(n,71)*8+field(n,208)*6+field(n,512)*5+rng.normal(size=(n,n))*10
    relief=bevel*2.7+rough*.018
    normal=np.dstack([np.roll(relief,1,1)-relief,relief-np.roll(relief,1,0),np.ones_like(x)])
    normal=normal/np.linalg.norm(normal,axis=2)[:,:,None]
    Image.fromarray(np.clip(128+normal*127,0,255).astype('uint8')).save(root/'flag-n.jpg',quality=89)
    Image.fromarray(np.clip(albedo+rough[:,:,None],0,255).astype('uint8')).save(root/'flag.jpg',quality=92)


def caustic(n=2048):
    # Trace parallel rays through a periodic height field onto the pool floor.
    wave=field(n,13)+.48*field(n,21)+.13*field(n,34)
    y,x=np.indices(wave.shape)
    for axis,arr in enumerate((y,x)):
        d=(np.roll(wave,2,axis)-np.roll(wave,-2,axis))*550
        arr[:]=np.rint(arr+d).astype(int)%n
    light=np.bincount((y*n+x).ravel(),minlength=n*n).reshape(n,n)
    img=Image.fromarray(np.uint8(np.clip(light*36,0,255)))
    img.resize((512,512),Image.Resampling.LANCZOS).save(root/'ripple.jpg',quality=93)


if __name__=='__main__':
    caustic()
    paving()
