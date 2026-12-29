"""Mede as logos de public/img/logos para o rodapé dar o mesmo peso a todos os apoios.
proporcao = largura/altura do desenho (recortado justo, sem margem vazia);
tinta = fração da caixa que o desenho preenche (média do alfa).
Uso: python3 scripts/medir-logos.py [arquivo ...]   (sem argumento, mede todas)"""
import sys, glob, os
from PIL import Image
arqs = sys.argv[1:] or sorted(glob.glob('public/img/logos/*.png'))
for p in arqs:
    im = Image.open(p).convert('RGBA'); a = im.getchannel('A')
    bb = a.point(lambda v: 255 if v > 8 else 0).getbbox(); c = a.crop(bb); w, h = c.size
    aviso = '' if bb == (0, 0, *im.size) else f'  ATENÇÃO: margem vazia, recorte para {bb}'
    print(f"{os.path.basename(p)[:-4]:22} proporcao: {w / h:.3f}, tinta: {sum(c.getdata()) / 255 / (w * h):.3f}{aviso}")
