const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Student = require('./models/Student');
const Teacher = require('./models/Teacher');

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/edutrack');
        console.log('✅ Connected to MongoDB');

        // Check users
        const users = await User.find({});
        console.log('\n📊 Users in database:');
        console.log('=====================');
        users.forEach(user => {
            console.log(`Name: ${user.name}`);
            console.log(`Email: ${user.email}`);
            console.log(`Role: ${user.role}`);
            console.log(`Student ID: ${user.studentId || 'N/A'}`);
            console.log(`Teacher ID: ${user.teacherId || 'N/A'}`);
            console.log('---------------------');
        });

        // Check students
        const students = await Student.find({}).populate('user');
        console.log('\n📊 Students in database:');
        console.log('=======================');
        students.forEach(student => {
            console.log(`Name: ${student.user?.name}`);
            console.log(`Roll Number: ${student.rollNumber}`);
            console.log(`Class: ${student.class}`);
            console.log('---------------------');
        });

        // Check teachers
        const teachers = await Teacher.find({}).populate('user');
        console.log('\n📊 Teachers in database:');
        console.log('=======================');
        teachers.forEach(teacher => {
            console.log(`Name: ${teacher.user?.name}`);
            console.log(`Employee ID: ${teacher.employeeId}`);
            console.log(`Department: ${teacher.department}`);
            console.log('---------------------');
        });

        console.log('\n✅ Database check complete');
        process.exit(0);

    } catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};

checkDB();