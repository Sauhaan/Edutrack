const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const DATA_DIR = path.join(__dirname, 'data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

async function seedComplete() {
    try {
        console.log('🌱 Starting database seed...');
        
        // Clear existing files
        const files = ['users.json', 'students.json', 'teachers.json', 'classes.json', 'subjects.json'];
        files.forEach(file => {
            const filePath = path.join(DATA_DIR, file);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log(`Deleted: ${file}`);
            }
        });

        // ========== CREATE TEACHER ==========
        console.log('\n📝 Creating teacher...');
        
        const teacherPassword = 'teacher123';
        const teacherSalt = await bcrypt.genSalt(10);
        const teacherHash = await bcrypt.hash(teacherPassword, teacherSalt);
        
        // Verify teacher hash
        const teacherVerify = await bcrypt.compare(teacherPassword, teacherHash);
        console.log('Teacher password hash verification:', teacherVerify ? 'PASSED ✅' : 'FAILED ❌');

        const teacherUser = {
            id: uuidv4(),
            name: 'Dr. Rajesh Kumar',
            email: 'rajesh.kumar@edutrack.edu',
            password: teacherHash,
            role: 'teacher',
            teacherId: 'TCH001',
            phoneNumber: '9876543210',
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        const teacher = {
            id: uuidv4(),
            userId: teacherUser.id,
            employeeId: 'TCH001',
            department: 'Computer Science',
            designation: 'Professor',
            qualification: 'Ph.D. in Computer Science',
            specialization: ['Web Development', 'Database Systems'],
            phoneNumber: '9876543210',
            joiningDate: new Date().toISOString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // ========== CREATE STUDENTS ==========
        console.log('\n📝 Creating students...');
        
        const studentPassword = 'student123';
        const studentSalt = await bcrypt.genSalt(10);
        const studentHash = await bcrypt.hash(studentPassword, studentSalt);
        
        // Verify student hash
        const studentVerify = await bcrypt.compare(studentPassword, studentHash);
        console.log('Student password hash verification:', studentVerify ? 'PASSED ✅' : 'FAILED ❌');

        const users = [teacherUser];
        const students = [];
        
        for (let i = 1; i <= 3; i++) { // Create 3 students for testing
            const studentUser = {
                id: uuidv4(),
                name: `Student ${i}`,
                email: `student${i}@edutrack.edu`,
                password: studentHash, // Use same hash for all students
                role: 'student',
                studentId: `2026CS00${i}`,
                universityCode: `UNI${String(i).padStart(6, '0')}`,
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            const student = {
                id: uuidv4(),
                userId: studentUser.id,
                rollNumber: `2026CS00${i}`,
                classId: 'class-1', // Will be updated later
                section: 'A',
                semester: 3,
                batch: '2026',
                fatherName: `Father ${i}`,
                motherName: `Mother ${i}`,
                dateOfBirth: new Date('2005-01-01').toISOString(),
                address: {
                    street: `Street ${i}`,
                    city: 'Bangalore',
                    state: 'Karnataka',
                    pincode: '560001'
                },
                enrollmentDate: new Date().toISOString(),
                subjectIds: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            
            users.push(studentUser);
            students.push(student);
        }

        // ========== CREATE SUBJECTS ==========
        console.log('\n📝 Creating subjects...');
        
        const subjects = [
            {
                id: uuidv4(),
                subjectCode: 'CS101',
                subjectName: 'Introduction to Programming',
                department: 'Computer Science',
                semester: 1,
                credits: 4,
                teacherIds: [teacher.id],
                classIds: [],
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: uuidv4(),
                subjectCode: 'CS102',
                subjectName: 'Data Structures',
                department: 'Computer Science',
                semester: 2,
                credits: 4,
                teacherIds: [teacher.id],
                classIds: [],
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: uuidv4(),
                subjectCode: 'CS201',
                subjectName: 'Database Management Systems',
                department: 'Computer Science',
                semester: 3,
                credits: 3,
                teacherIds: [teacher.id],
                classIds: [],
                isActive: true,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];

        // ========== CREATE CLASS ==========
        console.log('\n📝 Creating class...');
        
        const classObj = {
            id: uuidv4(),
            className: 'BCA',
            section: 'A',
            semester: 3,
            batch: '2026',
            classTeacherId: teacher.id,
            subjects: subjects.map(s => ({ 
                subjectId: s.id, 
                teacherId: teacher.id 
            })),
            studentIds: students.map(s => s.id),
            academicYear: '2025-2026',
            isActive: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        // Update students with classId
        students.forEach(s => {
            s.classId = classObj.id;
            s.subjectIds = subjects.map(sub => sub.id);
        });

        // ========== WRITE FILES ==========
        console.log('\n💾 Writing files...');
        
        fs.writeFileSync(path.join(DATA_DIR, 'users.json'), JSON.stringify(users, null, 2));
        fs.writeFileSync(path.join(DATA_DIR, 'teachers.json'), JSON.stringify([teacher], null, 2));
        fs.writeFileSync(path.join(DATA_DIR, 'students.json'), JSON.stringify(students, null, 2));
        fs.writeFileSync(path.join(DATA_DIR, 'subjects.json'), JSON.stringify(subjects, null, 2));
        fs.writeFileSync(path.join(DATA_DIR, 'classes.json'), JSON.stringify([classObj], null, 2));
        
        // Create empty files for other collections
        const emptyFiles = ['attendance.json', 'gatepasses.json', 'marks.json', 'circulars.json', 'events.json'];
        emptyFiles.forEach(file => {
            fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify([], null, 2));
        });

        // ========== FINAL VERIFICATION ==========
        console.log('\n✅ Database seeded successfully!');
        console.log('=================================');
        console.log('📊 Summary:');
        console.log(`Users: ${users.length} (1 teacher, ${students.length} students)`);
        console.log(`Subjects: ${subjects.length}`);
        console.log(`Classes: 1`);
        console.log('=================================');
        console.log('🔐 LOGIN CREDENTIALS:');
        console.log('=================================');
        console.log('👨‍🏫 TEACHER:');
        console.log('   Employee ID: TCH001');
        console.log('   Password: teacher123');
        console.log('   Email: rajesh.kumar@edutrack.edu');
        console.log('');
        console.log('👨‍🎓 STUDENT:');
        console.log('   Roll Number: 2026CS001');
        console.log('   Password: student123');
        console.log('   Email: student1@edutrack.edu');
        console.log('=================================');

        // Test teacher login
        console.log('\n🔍 Testing teacher login:');
        const savedUsers = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'users.json'), 'utf8'));
        const savedTeacher = savedUsers.find(u => u.role === 'teacher');
        
        if (savedTeacher) {
            const testTeacher = await bcrypt.compare('teacher123', savedTeacher.password);
            console.log(`Teacher password check: ${testTeacher ? '✅ WORKS' : '❌ FAILS'}`);
        }

        // Test student login
        const savedStudent = savedUsers.find(u => u.role === 'student');
        if (savedStudent) {
            const testStudent = await bcrypt.compare('student123', savedStudent.password);
            console.log(`Student password check: ${testStudent ? '✅ WORKS' : '❌ FAILS'}`);
        }

    } catch (error) {
        console.error('❌ Error seeding database:', error);
    }
}

seedComplete();