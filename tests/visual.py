"""Compare reviewed Chrome baselines using Pillow, with tolerance for rasterization."""
from pathlib import Path
import os
from PIL import Image, ImageChops
for ref in Path(__file__).with_name('baseline').glob('*.webp'):
    if ref.name.startswith('before'):continue
    a=Image.open(ref).convert('RGB')
    b=Image.open(Path(os.getenv('SNAPSHOT_DIR','brag-output'))/(ref.stem+'.png')).convert('RGB')
    assert a.size==b.size,ref
    diff=ImageChops.difference(a,b).convert('L').histogram()
    ratio=sum(diff[32:])/sum(diff)
    print(ref.name,round(100*ratio,3),'% changed')
    assert ratio<0.015,ref
