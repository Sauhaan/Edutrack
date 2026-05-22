const User = require('./models/User');
const fileHelpers = require('./utils/fileHelpers');

async function checkUser() {
    try {
        // Initialize data files
        await fileHelpers.initializeDataFiles();
        
        // Find teacher user
        const teacherUser = await User.findOne({ email: 'rajesh.kumar@edutrack.edu' });
        
        if (!teacherUser) {
            console.log('❌ Teacher user not found!');
            return;
        }
        
        console.log('✅ Teacher user found:');
        console.log('Name:', teacherUser.name);
        console.log('Email:', teacherUser.email);
        console.log('Role:', teacherUser.role);
        console.log('Teacher ID:', teacherUser.teacherId);
        console.log('Password hash:', teacherUser.password);
        
        // Test password comparison
        const testPassword = 'teacher123';
        const isMatch = await teacherUser.comparePassword(testPassword);
        console.log('Password match for "teacher123":', isMatch);
        
        // List all users
        console.log('\n📊 All users:');
        const allUsers = await User.findAll();
        allUsers.forEach(u => {
            console.log(`- ${u.name} (${u.role}): ${u.email}`);
        });
        
    } catch (error) {
        console.error('Error:', error);
    }
}

checkUser();