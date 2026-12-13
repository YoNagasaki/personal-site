import io
import sqlite3
import unittest
from stats import SCHEMA, app, record


class Counters(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(':memory:')
        self.addCleanup(self.db.close)
        self.db.executescript(SCHEMA)

    def test_periods(self):
        # 16:00 UTC 是北京时间次日零点
        midnight = 20000 * 86400 + 16 * 3600
        for n, age in enumerate([31, 12, 7, 6, 1, 0]):
            record(self.db, str(n)*32, 'view', midnight - age * 86400)
        record(self.db, '5'*32, 'view', midnight-1)
        totals = record(self.db, '5'*32, 'view', midnight+1)
        self.assertEqual([totals[d]['uv'] for d in (1,7,30,0)], [1,3,5,6])
        self.assertEqual([totals[d]['pv'] for d in (1,7,30,0)], [2,5,7,8])

    def test_activity(self):
        for who in ('a','b'):
            record(self.db, who*32, 'view', 1000)
        record(self.db,'a'*32,'tool:json',1002)
        record(self.db,'a'*32,'game:mine',1004)
        data = record(self.db, 'a'*32, 'pulse', 1301)
        self.assertEqual(data['online'],1)
        self.assertEqual(data[1],{'pv':2,'uv':2,'tool':[['json',1]],'game':[['mine',1]]})

    def test_invalid(self):
        env = {'PATH_INFO':'/api/stats','REQUEST_METHOD':'POST','CONTENT_TYPE':'application/json'}
        for body in (b'{}', b'[1]', b'not JSON', b'{"visitor":"11111111111111111111111111111111","event":"tool:unknown"}'):
            env.update({'wsgi.input':io.BytesIO(body),'CONTENT_LENGTH':str(len(body))})
            app(env,lambda code, headers: self.assertEqual(code,'400 Bad Request'))


if __name__ == '__main__':
    unittest.main()
