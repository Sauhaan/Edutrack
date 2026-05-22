// Prisma Seed Script — PostgreSQL
require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

const seedPostgres = async () => {
    try {
        console.log('🌱 Seeding PostgreSQL database via Prisma...');

        // Clear in reverse dependency order
        await prisma.studentGreeting.deleteMany({});
        await prisma.studentSubject.deleteMany({});
        await prisma.classSubject.deleteMany({});
        await prisma.subjectTeacher.deleteMany({});
        await prisma.attendance.deleteMany({});
        await prisma.mark.deleteMany({});
        await prisma.fee.deleteMany({});
        await prisma.gatepass.deleteMany({});
        await prisma.greeting.deleteMany({});
        await prisma.poll.deleteMany({});
        await prisma.circular.deleteMany({});
        await prisma.event.deleteMany({});
        await prisma.gallery.deleteMany({});
        await prisma.resource.deleteMany({});
        await prisma.student.deleteMany({});
        await prisma.class.deleteMany({});
        await prisma.subject.deleteMany({});
        await prisma.teacher.deleteMany({});
        await prisma.user.deleteMany({});
        console.log('✅ Cleared existing PostgreSQL data');

        // Create Teacher
        const hashedTeacherPass = await bcrypt.hash('teacher123', 10);
        const teacherUser = await prisma.user.create({
            data: { name: 'Dr. Rajesh Kumar', email: 'rajesh.kumar@edutrack.edu', password: hashedTeacherPass, role: 'teacher', teacherId: 'TCH001', phoneNumber: '9876543210' },
        });
        const teacher = await prisma.teacher.create({
            data: { userId: teacherUser.id, employeeId: 'TCH001', department: 'Computer Science', designation: 'Professor', qualification: 'Ph.D. in Computer Science', specialization: ['Web Development', 'Database Systems'], phoneNumber: '9876543210' },
        });
        console.log('✅ Teacher created: TCH001');

        // Create Subjects
        const subjectsData = [
            { subjectCode: 'CS101', subjectName: 'Introduction to Programming', department: 'Computer Science', semester: '1', credits: 4 },
            { subjectCode: 'CS102', subjectName: 'Data Structures', department: 'Computer Science', semester: '2', credits: 4 },
            { subjectCode: 'CS201', subjectName: 'Database Management Systems', department: 'Computer Science', semester: '3', credits: 3 },
        ];
        const subjects = [];
        for (const s of subjectsData) {
            const subject = await prisma.subject.create({ data: s });
            await prisma.subjectTeacher.create({ data: { subjectId: subject.id, teacherId: teacher.id } });
            subjects.push(subject);
        }
        console.log('✅ Subjects created:', subjects.length);

        // Create Class
        const class1 = await prisma.class.create({
            data: { className: 'BCA', section: 'A', semester: '3', batch: '2026', classTeacherId: teacher.id, academicYear: '2025-2026' },
        });
        for (const subject of subjects) {
            await prisma.classSubject.create({ data: { classId: class1.id, subjectId: subject.id, teacherId: teacher.id } });
        }
        console.log('✅ Class created: BCA-A');

        // Create 10 Students
        const hashedStudentPass = await bcrypt.hash('student123', 10);
        const year = new Date().getFullYear();
        for (let i = 1; i <= 10; i++) {
            const rollNumber = `${year}CS${String(i).padStart(3, '0')}`;
            const studentUser = await prisma.user.create({
                data: { name: `Student ${i}`, email: `student${i}@edutrack.edu`, password: hashedStudentPass, role: 'student', studentId: rollNumber, universityCode: `UNI${String(i).padStart(6, '0')}` },
            });
            const student = await prisma.student.create({
                data: { userId: studentUser.id, rollNumber, classId: class1.id, section: 'A', semester: '3', batch: '2026', fatherName: `Father ${i}`, motherName: `Mother ${i}`, dateOfBirth: new Date('2005-01-01'), address: { street: `Street ${i}`, city: 'Bangalore', state: 'Karnataka', pincode: '560001' } },
            });
            for (const subject of subjects) {
                await prisma.studentSubject.create({ data: { studentId: student.id, subjectId: subject.id } });
            }
        }
        console.log('✅ 10 Students created');

        console.log('=================================');
        console.log('🎉 PostgreSQL seeded successfully!');
        console.log('👨‍🏫 Teacher: TCH001 / teacher123');
        console.log('👨‍🎓 Student: student1@edutrack.edu / student123');
        console.log('=================================');
    } catch (error) {
        console.error('❌ Prisma seed error:', error);
    } finally {
        await prisma.$disconnect();
    }
};

if (require.main === module) seedPostgres();
module.exports = seedPostgres;
