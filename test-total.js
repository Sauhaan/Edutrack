const http = require('http');

function request(path, method, body = null, cookies = '') {
    return new Promise((resolve, reject) => {
        let postBody = '';
        const headers = { 'Cookie': cookies };

        if (body) {
            postBody = JSON.stringify(body);
            headers['Content-Type'] = 'application/json';
            headers['Content-Length'] = Buffer.byteLength(postBody);
        }

        const options = {
            hostname: 'localhost',
            port: 3000,
            path: path,
            method: method,
            headers: headers
        };

        const req = http.request(options, (res) => {
            let resBody = '';
            res.on('data', chunk => resBody += chunk);
            res.on('end', () => resolve({
                status: res.statusCode,
                headers: res.headers,
                body: resBody
            }));
        });

        req.on('error', reject);
        if (body) req.write(postBody);
        req.end();
    });
}

async function runTests() {
    try {
        const loginRes = await request('/auth/login', 'POST', {
            loginType: 'teacher',
            universityCode: 'TCH001',
            password: 'teacher 123'
        });
        
        let cookies = loginRes.headers['set-cookie'] ? loginRes.headers['set-cookie'].join('; ') : '';

        const totalRes = await request('/teacher/total-students', 'GET', null, cookies);
        
        console.log('Total Students Status:', totalRes.status);
        console.log('Total Students Response:', totalRes.body.substring(0, 100)); // Print first 100 chars

    } catch (err) {
        console.error('Test error:', err);
    }
}

runTests();
