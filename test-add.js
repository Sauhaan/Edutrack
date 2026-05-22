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
        console.log('--- 1. Login as Teacher ---');
        const loginRes = await request('/auth/login', 'POST', {
            loginType: 'teacher',
            universityCode: 'TCH001',
            password: 'teacher 123'
        });
        
        let cookies = loginRes.headers['set-cookie'] ? loginRes.headers['set-cookie'].join('; ') : '';
        if (!cookies) throw new Error("Login failed");

        console.log('\n--- 2. Add Unique Student ---');
        const uniqueId = Date.now();
        const studentRes = await request('/teacher/add-student', 'POST', {
            name: 'Test Student ' + uniqueId,
            email: 'test' + uniqueId + '@example.com',
            password: 'password123',
            rollNumber: 'R' + uniqueId,
            className: 'BCA',
            section: 'A',
            semester: '1',
            batch: '2027',
            fatherName: 'Father',
            motherName: 'Mother',
            dateOfBirth: '2005-01-01',
            phoneNumber: '1234567890',
            address: JSON.stringify({
                street: '123 Main St',
                city: 'Cityville',
                state: 'State',
                pincode: '123456'
            })
        }, cookies);
        
        console.log('Add Student Status:', studentRes.status);
        console.log('Add Student Response:', studentRes.body);

    } catch (err) {
        console.error('Test error:', err);
    }
}

runTests();
