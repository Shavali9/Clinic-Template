# Makes clinic-single.html: one file with styles, script, fonts and images inside.
# Run after editing: python3 build-single.py
import base64, re, pathlib
root = pathlib.Path(__file__).parent
read = lambda p: (root / p).read_text()
def data(path, mime):
    return f'data:{mime};base64,' + base64.b64encode((root / path).read_bytes()).decode()
css = re.sub(r'url\((fonts/[^)]+)\)', lambda m: f'url({data(m[1], "font/woff2")})', read('style.css'))
page = read('index.html')
page = page.replace('<link rel="stylesheet" href="style.css">', f'<style>{css}</style>')
page = page.replace('<script src="script.js"></script>', f'<script>{read("script.js")}</script>')
types = {'jpg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp'}
page = re.sub(r'"(images/[^"]+\.(jpg|png|webp))"', lambda m: f'"{data(m[1], types[m[2]])}"', page)
(root / 'clinic-single.html').write_text(page)
print('built clinic-single.html')
