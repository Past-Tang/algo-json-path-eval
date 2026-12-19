import os
import json
lines = open('/output/' + os.listdir('/input')[0][:-2] + 'out', 'w')
file, *rows = open('/input/' + os.listdir('/input')[0])
for row in rows:
    line = json.loads(row)
    for token in file.strip('\n').split('.'):
        line = line.get(token) if type(line) == dict else None
    lines.write(json.dumps(line, ensure_ascii=0, separators=',:') + '\n')