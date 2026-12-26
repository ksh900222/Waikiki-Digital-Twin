"""Extract Diamond Head at 8 m spacing from the public USGS 3DEP 1 m DEM.
Run with numpy, pyproj, tifffile and imagecodecs. Output is in decimetres.
"""
import subprocess
from pathlib import Path
import numpy as np
from pyproj import Transformer
from tifffile import TiffFile

project = Path(__file__).resolve().parents[1]
src = project/'previews/terrain.tif'
src.parent.mkdir(exist_ok=True)
if not src.exists():
    url = ('https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1m/Projects/'
           'HI_NOAAMauiOahu_2020_B20/TIFF/USGS_1M_4_x62y236_HI_NOAAMauiOahu_2020_B20.tif')
    subprocess.run(['curl','-fsSL','--retry','2',url,'-o',str(src)],check=True)
with TiffFile(src) as tif:
    meta = tif.geotiff_metadata
    assert meta['ProjectedCSTypeGeoKey']==26904 and meta['ModelPixelScale'][:2]==[1.,1.]
    left, top = meta['ModelTiepoint'][3:5]
    dem = tif.asarray()
    z,x = np.mgrid[760:2809:8,800:3361:8]
    east,north = Transformer.from_crs(4326,26904,always_xy=True).transform(
        -157.827+x/103770,21.277-z/110730)
    rows,cols = (top-north).astype(int),(east-left).astype(int)
    assert rows.max()<len(dem)-4 and cols.max()<dem.shape[1]-4
    patch = np.stack([dem[rows+i,cols+j] for i in range(-2,3) for j in range(-2,3)])
    h = np.where(patch < -5,0,patch).mean(axis=0)
    print(h.shape,h.min(),h.max(),np.unravel_index(h.argmax(),h.shape))
    assert h.shape==(257,321) and 215<h.max()<250
    (10*h).round().astype('<i2').tofile(project/'public/assets/diamond-head.bin')
