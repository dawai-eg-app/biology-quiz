import json
cfg=json.load(open('bundles.json',encoding='utf-8'))
for name,files in cfg.items():
    out=[]
    for f in files:
        body=open(f,encoding='utf-8').read().rstrip('\n')
        out.append('/* ===== %s ===== */\n%s\n;\n'%(f,body))
    open(name,'w',encoding='utf-8').write(''.join(out))
    print(name,len(files))
