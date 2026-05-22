require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/database');
const User = require('./models/User');
const Teacher = require('./models/Teacher');
const Student = require('./models/Student');
const Class = require('./models/Class');
const Subject = require('./models/Subject');

const seedDatabase = async () => {
    try {
        console.log('🌱 Seeding database...');

        // Connect to MongoDB
        await connectDB();
        
        // Clear existing data from MongoDB
        await User.deleteMany({});
        await Teacher.deleteMany({});
        await Student.deleteMany({});
        await Class.deleteMany({});
        await Subject.deleteMany({});
        console.log('✅ Cleared existing data from database');

        const teacherUser = await User.create({
            name: 'Dr. Rajesh Kumar',
            email: 'rajesh.kumar@edutrack.edu',
            password: 'teacher123',
            role: 'teacher',
            teacherId: 'TCH001',
            phoneNumber: '9876543210'
        });

        const teacher = await Teacher.create({
            userId: teacherUser.id,
            employeeId: 'TCH001',
            department: 'Computer Science',
            designation: 'Professor',
            qualification: 'Ph.D. in Computer Science',
            specialization: ['Web Development', 'Database Systems'],
            phoneNumber: '9876543210'
        });

        console.log('✅ Teacher created with ID: TCH001');

        // Create Subjects
        const subjects = await Subject.createMany([
            {
                subjectCode: 'CS101',
                subjectName: 'Introduction to Programming',
                department: 'Computer Science',
                semester: 1,
                credits: 4,
                teacherIds: [teacher.id]
            },
            {
                subjectCode: 'CS102',
                subjectName: 'Data Structures',
                department: 'Computer Science',
                semester: 2,
                credits: 4,
                teacherIds: [teacher.id]
            },
            {
                subjectCode: 'CS201',
                subjectName: 'Database Management Systems',
                department: 'Computer Science',
                semester: 3,
                credits: 3,
                teacherIds: [teacher.id]
            }
        ]);

        console.log('✅ Subjects created');

        // Create Class
        const class1 = await Class.create({
            className: 'BCA',
            section: 'A',
            semester: 3,
            batch: '2026',
            classTeacherId: teacher.id,
            subjects: subjects.map(s => ({ 
                subjectId: s.id, 
                teacherId: teacher.id 
            })),
            academicYear: '2025-2026',
            studentIds: []
        });

        console.log('✅ Class created');

        // Create Students
        for (let i = 1; i <= 10; i++) {
            const studentUser = await User.create({
                name: `Student ${i}`,
                email: `student${i}@edutrack.edu`,
                password: 'student123',
                role: 'student',
                studentId: `${new Date().getFullYear()}CS${String(i).padStart(3, '0')}`,
                universityCode: `UNI${String(i).padStart(6, '0')}`
            });

            const student = await Student.create({
                userId: studentUser.id,
                rollNumber: `${new Date().getFullYear()}CS${String(i).padStart(3, '0')}`,
                classId: class1.id,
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
                subjectIds: subjects.map(s => s.id)
            });

            // Add student to class
            class1.studentIds.push(student.id);
        }

        await Class.update(class1.id, { studentIds: class1.studentIds });
        console.log('✅ 10 students created');

        // Verify the teacher password
        const verifyTeacher = await User.findOne({ email: 'rajesh.kumar@edutrack.edu' });
        const isPasswordCorrect = await verifyTeacher.comparePassword('teacher123');
        console.log('✅ Teacher password verification:', isPasswordCorrect ? 'PASSED' : 'FAILED');

        console.log('=================================');
        console.log('🎉 Database seeded successfully!');
        console.log('=================================');
        console.log('📝 Login Credentials:');
        console.log('👨‍🏫 Teacher:');
        console.log('   Email: rajesh.kumar@edutrack.edu');
        console.log('   Password: teacher123');
        console.log('   Employee ID: TCH001');
        console.log('');
        console.log('👨‍🎓 Student:');
        console.log('   Email: student1@edutrack.edu');
        console.log('   Password: student123');
        console.log('   Roll Number: 2026CS001');
        console.log('=================================');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
    } finally {
        const mongoose = require('mongoose');
        await mongoose.connection.close();
    }
};

// Run seed if called directly
if (require.main === module) {
    seedDatabase();
}

module.exports = seedDatabase;