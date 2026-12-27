const http = require('http');
let students = [{ id: 1, name: 'Aarav', age: 20 }];
let nextId = 2;

http.createServer(async (req, res) => {
  const send = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };
  const path = new URL(req.url, 'http://localhost').pathname;
  const method = req.method;
  if (path === '/students' && method === 'GET')
    return send(200, students);

  const match = path.match(/^\/students\/(\d+)$/);
  const index = match ? students.findIndex(s => s.id === Number(match[1])) : -1;
  if (match && ['PUT', 'DELETE'].includes(method) && index === -1)
    return send(404, { error: 'Student not found' });
  if (match && method === 'DELETE')
    return send(200, students.splice(index, 1)[0]);

  const post = path === '/students' && method === 'POST';
  const put = match && method === 'PUT';
  if (post || put) {
    let body = '';
    for await (const chunk of req) body += chunk;
    let data;
    try { data = JSON.parse(body); }
    catch { return send(400, { error: 'Invalid JSON' }); }
    if (!data || typeof data.name !== 'string' || !data.name.trim() ||
        !Number.isInteger(data.age) || data.age <= 0)
      return send(400, { error: 'Invalid data' });
    if (post) {
      const student = { id: nextId++, name: data.name, age: data.age };
      students.push(student);
      return send(201, student);
    }
    students[index] = { ...students[index], name: data.name, age: data.age };
    return send(200, students[index]);
  }
  send(404, { error: 'Route not found' });
}).listen(3001, () => console.log('Exp 5 running on port 3001'));
