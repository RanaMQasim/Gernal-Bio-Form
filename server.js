const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  // Serve form.html when user visits "/"
  if (req.url === '/' && req.method === 'GET') {
    const filePath = path.join(__dirname, 'form.html');
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.statusCode = 500;
        res.end('Error loading form');
        return;
      }
      res.setHeader('Content-Type', 'text/html');
      res.end(data);
    });
    return;
  }

  // Handle form submission
  if (req.url.toLowerCase() === '/submit-details' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const parsedData = new URLSearchParams(body);

      const userInfo = `
Name: ${parsedData.get('username')}
Father Name: ${parsedData.get('fathername')}
Date of Birth: ${parsedData.get('dob')}
Age: ${parsedData.get('age')}
Gender: ${parsedData.get('gender')}
School: ${parsedData.get('school')}
City: ${parsedData.get('city')}
Address: ${parsedData.get('address')}
Hobbies: ${parsedData.getAll('hobbies').join(', ')}
----------------------------
`;

      fs.appendFileSync('user.txt', userInfo);

      // Redirect to form page
      res.statusCode = 302;
      res.setHeader('Location', '/');
      res.end();
    });
    return;
  }

  // 404 Page
  res.statusCode = 404;
  res.setHeader('Content-Type', 'text/html');
  res.end('<h1>404 - Page Not Found</h1>');
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
