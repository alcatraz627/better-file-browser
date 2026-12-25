"""Holds the test phone: real touches in its Chrome, with pictures and page readings on request.

  python3 e2e/redmi/hand.py STEP [STEP ...]     places are picture pixels, 1080 x 2400 upright
    open:URL   tap:X,Y   twice:X,Y   long:X,Y   swipe:X1,Y1,X2,Y2[,MS]   on:SELECTOR (scrolls to it, taps its middle)
    pinch:SELECTOR,SCALE   type:TEXT   key:back|enter|del   turn:side|up   wait:MS   reload:
    shot:NAME (into e2e/shots/redmi)   js:EXPR (prints the value)
Start e2e/redmi/stand.mjs first. Touches nothing unless Chrome is in front.
"""
import json
import pathlib
import subprocess
import sys
import time

HERE = pathlib.Path(__file__).parent
SHOTS = HERE.parent / 'shots' / 'redmi'
KEYS = {'back': '4', 'enter': '66', 'del': '67'}


def run(*a):
    r = subprocess.run(a, capture_output=True, timeout=40)
    if r.returncode:
        sys.exit(f'{a[0]} {a[-1]}: {(r.stderr or r.stdout).decode()[:300]}')
    return r.stdout


SERIAL = run('node', str(HERE / 'adb.mjs')).decode().strip()


def adb(*a):
    return run('adb', '-s', SERIAL, *a)


def js(expr):
    return run('node', str(HERE / 'page.mjs'), 'js', expr).decode().strip()


def front():
    out = adb('shell', 'dumpsys', 'activity', 'activities').decode()
    top = next((ln.strip() for ln in out.splitlines() if 'topResumedActivity' in ln), '')
    if 'com.android.chrome' not in top:
        sys.exit(f'STOP, Chrome is not in front: {top}')


def middle(sel):
    """The middle of the first thing that shows and matches, in the page's own pixels, with how many screen pixels each is
    and how far the camera pushes the page in when the phone is on its side."""
    got = json.loads(js(f'(()=>{{const e=[...document.querySelectorAll({json.dumps(sel)})].find(x=>x.checkVisibility());if(!e)return null;'
                        'const at=()=>e.getBoundingClientRect(),hit=r=>e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));let r=at();if(!hit(r)){e.scrollIntoView({block:"center",inline:"center"});r=at()}return[r.x+r.width/2,r.y+r.height/2,devicePixelRatio,screen.height>screen.width?0:34]})()'))
    if not got:
        sys.exit(f'nothing showing matches {sel}')
    return got


for step in sys.argv[1:]:
    verb, colon, arg = step.partition(':')
    if verb == 'open':
        adb('shell', 'am', 'start', '-a', 'android.intent.action.VIEW', '-d', f"'{arg}'", '-p', 'com.android.chrome')
        time.sleep(3)
        continue
    if verb == 'wait':
        time.sleep(int(arg) / 1000)
        continue
    if verb == 'shot':
        SHOTS.mkdir(parents=True, exist_ok=True)
        f = SHOTS / f'{arg}.png'
        f.write_bytes(adb('exec-out', 'screencap', '-p'))
        print(f)
        continue
    if verb == 'js':
        print(js(arg))
        continue
    front()
    if verb == 'tap':
        adb('shell', 'input', 'tap', *arg.split(','))
    elif verb == 'on':
        x, y, dpr, cutout = middle(arg)
        adb('shell', 'input', 'tap', str(round((x + cutout) * dpr)), str(round((y + 34) * dpr)))
    elif verb == 'twice':
        x, y = arg.split(',')
        adb('shell', f'input tap {x} {y} & sleep 0.12; input tap {x} {y}; wait')
    elif verb == 'pinch':
        sel, by = arg.rsplit(',', 1)
        x, y = middle(sel)[:2]
        run('node', str(HERE / 'page.mjs'), 'pinch', str(x), str(y), by)
    elif verb == 'long':
        x, y = arg.split(',')
        adb('shell', 'input', 'swipe', x, y, x, y, '700')
    elif verb == 'swipe':
        p = arg.split(',')
        adb('shell', 'input', 'swipe', *(p if len(p) == 5 else p + ['250']))
    elif verb == 'type':
        adb('shell', 'input', 'text', "'" + arg.replace("'", '').replace(' ', '%s') + "'")
    elif verb == 'key':
        adb('shell', 'input', 'keyevent', KEYS[arg])
    elif verb == 'reload':
        js('location.reload()')
        time.sleep(2)
    elif verb == 'turn':
        adb('shell', 'settings', 'put', 'system', 'accelerometer_rotation', '0')
        adb('shell', 'settings', 'put', 'system', 'user_rotation', '1' if arg == 'side' else '0')
        time.sleep(1)
    else:
        sys.exit(f'no such step: {step}')
    time.sleep(.6)
