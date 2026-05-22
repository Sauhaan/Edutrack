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
        console.log('Login Status:', loginRes.status);
        if (!cookies) throw new Error("Login failed");

        console.log('\n--- 2. Add Subject (POST) ---');
        const subjectRes = await request('/teacher/add-subject', 'POST', {
            subjectCode: 'CS102',
            subjectName: 'Data Structures',
            department: 'Computer Science',
            semester: '2',
            credits: '4'
        }, cookies);
        console.log('Add Subject Status:', subjectRes.status);
        console.log('Redirect Location:', subjectRes.headers.location);

        console.log('\n--- 3. Add Student (POST) ---');
        const studentRes = await request('/teacher/add-student', 'POST', {
            name: 'John Doe',
            email: 'johndoe@example.com',
            password: 'password123',
            rollNumber: '2026CS101',
            className: 'B.Tech',
            section: 'A',
            semester: '1',
            batch: '2026',
            fatherName: 'Richard Doe',
            motherName: 'Jane Doe',
            dateOfBirth: '2000-01-01',
            phoneNumber: '1234567890',
            address: JSON.stringify({
                street: '123 Main St',
                city: 'Cityville',
                state: 'State',
                pincode: '123456'
            })
        }, cookies);
        
        console.log('Add Student Status:', studentRes.status);
        if (studentRes.status === 200 || studentRes.status === 302) {
            console.log('Student added successfully.');
        } else {
            console.error('Failed to add student. Body:', studentRes.body);
        }

    } catch (err) {
        console.error('Test error:', err);
    }
}

runTests();
