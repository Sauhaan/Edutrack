const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const classesFile = path.join(dataDir, 'classes.json');
const subjectsFile = path.join(dataDir, 'subjects.json');

console.log('=== DEBUGGING CLASSES AND SUBJECTS ===\n');

// Read classes
try {
    const classesData = fs.readFileSync(classesFile, 'utf8');
    const classes = JSON.parse(classesData);
    
    console.log(`📚 FOUND ${classes.length} CLASSES:`);
    console.log('=====================================');
    
    classes.forEach((cls, index) => {
        console.log(`\nClass ${index + 1}:`);
        console.log('ID:', cls.id);
        console.log('Name:', cls.className);
        console.log('Section:', cls.section);
        console.log('Semester:', cls.semester);
        console.log('Academic Year:', cls.academicYear);
        console.log('Class Teacher ID:', cls.classTeacherId);
        console.log('Subjects in class:', cls.subjects ? cls.subjects.length : 0);
        
        if (cls.subjects && cls.subjects.length > 0) {
            console.log('Subject References:');
            cls.subjects.forEach((sub, i) => {
                console.log(`  ${i+1}. Subject ID: ${sub.subjectId}, Teacher ID: ${sub.teacherId}`);
            });
        }
    });
    
} catch (error) {
    console.error('Error reading classes:', error.message);
}

// Read subjects
console.log('\n\n📚 SUBJECTS IN DATABASE:');
console.log('========================');
try {
    const subjectsData = fs.readFileSync(subjectsFile, 'utf8');
    const subjects = JSON.parse(subjectsData);
    
    subjects.forEach((sub, index) => {
        console.log(`\nSubject ${index + 1}:`);
        console.log('ID:', sub.id);
        console.log('Name:', sub.subjectName);
        console.log('Code:', sub.subjectCode);
        console.log('Semester:', sub.semester);
        console.log('Teacher IDs:', sub.teacherIds);
    });
} catch (error) {
    console.error('Error reading subjects:', error.message);
}
