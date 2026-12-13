"""Small same-origin WSGI counter. Run with Python locally, Gunicorn in production."""
import hashlib
import json
import os
import re
import sqlite3
import time
from contextlib import closing
from pathlib import Path

DB = os.environ.get('STATS_DB', str(Path(__file__).with_name('stats.sqlite3')))
TOOLS = set('pomodoro todo password codec unit typing image-compression qr-code ncm-to-mp3 video-audio audio-format image-format image-join color-picker pdf-pages image-pdf json timestamp draw'.split())
GAMES = set('planet mine tower reaction five memory rhythm'.split())
EVENTS = {'view', 'pulse'} | {'tool:' + x for x in TOOLS} | {'game:' + x for x in GAMES}
SCHEMA = '''
CREATE TABLE IF NOT EXISTS totals(day INTEGER, event TEXT, n INTEGER, PRIMARY KEY(day,event));
CREATE TABLE IF NOT EXISTS visitors(id BLOB PRIMARY KEY, last_day INTEGER, active INTEGER);
CREATE INDEX IF NOT EXISTS visited ON visitors(last_day);
CREATE INDEX IF NOT EXISTS online ON visitors(active);
'''


def report(db, day, now):
    result = {'online': db.execute('SELECT COUNT(*) FROM visitors WHERE active>=?', (now-300,)).fetchone()[0]}
    for days in (1, 7, 30, 0):
        begin = day-days+1 if days else 0
        counts = db.execute('SELECT event,SUM(n) FROM totals WHERE day>=? GROUP BY event ORDER BY SUM(n) DESC,event', (begin,)).fetchall()
        data = {'pv': 0, 'uv': db.execute('SELECT COUNT(*) FROM visitors WHERE last_day>=?', (begin,)).fetchone()[0], 'tool': [], 'game': []}
        for event, count in counts:
            if event == 'view':
                data['pv'] = count
            else:
                kind, name = event.split(':')
                if len(data[kind]) < 3:
                    data[kind].append([name, count])
        result[days] = data
    return result


def record(db, visitor, event, now):
    day = (now + 8*3600) // 86400
    key = hashlib.sha256(visitor.encode()).digest()[:16]
    with db:
        if event != 'pulse':
            db.execute('INSERT INTO totals VALUES (?,?,1) ON CONFLICT(day,event) DO UPDATE SET n=n+1', (day, event))
        if event == 'view':
            db.execute('INSERT OR REPLACE INTO visitors VALUES (?,?,?)', (key, day, now))
        else:
            db.execute('UPDATE visitors SET active=? WHERE id=?', (now, key))
        return report(db, day, now)


def app(env, respond):
    def reply(status, payload=None):
        respond(status, [('Content-Type','application/json'), ('Cache-Control','no-store')])
        return [json.dumps(payload).encode()]

    if env['PATH_INFO'] != '/api/stats' or env['REQUEST_METHOD'] != 'POST':
        return reply('404 Not Found')
    if env.get('HTTP_SEC_FETCH_SITE', 'same-origin') != 'same-origin' or env.get('CONTENT_TYPE','').split(';')[0] != 'application/json':
        return reply('403 Forbidden')
    try:
        size = int(env.get('CONTENT_LENGTH') or 0)
        if not 0 < size <= 256:
            return reply('413 Payload Too Large')
        obj = json.loads(env['wsgi.input'].read(size))
        event, visitor = obj['event'], obj['visitor']
        if event not in EVENTS or not re.fullmatch('[a-f0-9]{32}', visitor):
            return reply('400 Bad Request')
    except (ValueError, TypeError, KeyError):
        return reply('400 Bad Request')
    with closing(sqlite3.connect(DB)) as db:
        db.executescript(SCHEMA)
        return reply('200 OK', record(db, visitor, event, int(time.time())))


if __name__ == '__main__':
    from wsgiref.simple_server import make_server
    with make_server('127.0.0.1', 8787, app) as server:
        server.serve_forever()
