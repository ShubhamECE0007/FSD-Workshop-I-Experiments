const http = require('http');
const students = [{ id: 1, name: 'Aarav', age: 20 }];

http.createServer((req, res) => {
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };

  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    const [, path, id] = req.url.split('/');
    const i = students.findIndex(s => s.id === Number(id));

    if (path !== 'students') return send(404, { message: 'Route not found' });
    if (req.method === 'GET' && !id) return send(200, students);
    if (id && i === -1) return send(404, { message: 'Student not found' });

    if (req.method === 'DELETE' && id) {
      students.splice(i, 1);
      return send(200, { message: 'Student deleted' });
    }

    if ((req.method === 'POST' && !id) || (req.method === 'PUT' && id)) {
      try {
        const { name, age } = JSON.parse(body);
        if (!name || !age) throw new Error();
        if (req.method === 'POST') {
          const student = { id: Date.now(), name, age };
          students.push(student);
          return send(201, student);
        }
        students[i] = { id: students[i].id, name, age };
        return send(200, students[i]);
      } catch {
        return send(400, { message: 'Invalid data' });
      }
    }

    send(404, { message: 'Route not found' });
  });
}).listen(3000, () => console.log('Server running on port 3000'));