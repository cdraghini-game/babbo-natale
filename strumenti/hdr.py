import sys,re,json
p='/home/user/natale/index.html'; s=open(p).read()
J=lambda x:json.dumps(x,ensure_ascii=False)
def setf(role,field,val):
    global s
    i=s.index(f' {role}:{{n:')
    m=re.compile(field+r':".*?",\n').search(s,i); s=s[:m.start()]+field+':'+J(val)+',\n'+s[m.end():]
def getc(name):
    i=s.index(f'const {name} = '); j=s.index(';\n',i); return json.loads(s[i+len(f'const {name} = '):j])
def setconst(name,val):
    global s
    i=s.index(f'const {name} = '); j=s.index(';\n',i)
    s=s[:i]+f'const {name} = '+J(val)+s[j:]
def rep(a,b):
    global s
    if s.count(a)!=1: sys.exit("COUNT "+a[:80])
    s=s.replace(a,b)
