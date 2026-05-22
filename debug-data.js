const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');

function readJSON(file) {
    try {
        return JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf8'));
    } catch (e) {
        console.log(`Error reading ${file}:`, e.message);
        return [];
    }
}

console.log('=== DATABASE DEBUG ===\n');

// Check classes
const classes = readJSON('classes.json');
console.log(`📚 CLASSES (${classes.length}):`);
classes.forEach((c, i) => {
    console.log(`\n${i+1}. ID: ${c.id}`);
    console.log(`   Name: ${c.className} - ${c.section}`);
    console.log(`   Subjects: ${c.subjects ? c.subjects.length : 0}`);
    if (c.subjects && c.subjects.length > 0) {
        c.subjects.forEach(s => {
            console.log(`   - Subject ID: ${s.subjectId}, Teacher ID: ${s.teacherId}`);
        });
    }
});

// Check subjects
const subjects = readJSON('subjects.json');
console.log(`\n\n📚 SUBJECTS (${subjects.length}):`);
subjects.forEach((s, i) => {
    console.log(`\n${i+1}. ID: ${s.id}`);
    console.log(`   Name: ${s.subjectName} (${s.subjectCode})`);
    console.log(`   Teacher IDs:`, s.teacherIds);
});

// Check teachers
const teachers = readJSON('teachers.json');
console.log(`\n\n👨‍🏫 TEACHERS (${teachers.length}):`);
teachers.forEach((t, i) => {
    console.log(`\n${i+1}. ID: ${t.id}`);
    console.log(`   Employee ID: ${t.employeeId}`);
    console.log(`   User ID: ${t.userId}`);
});