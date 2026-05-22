const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const classesFile = path.join(dataDir, 'classes.json');

try {
    const classesData = fs.readFileSync(classesFile, 'utf8');
    const classes = JSON.parse(classesData);
    
    console.log('=== CLASSES IN DATABASE ===');
    classes.forEach((cls, index) => {
        console.log(`\nClass ${index + 1}:`);
        console.log('ID:', cls.id);
        console.log('Name:', cls.className);
        console.log('Section:', cls.section);
        console.log('Semester:', cls.semester);
        console.log('Subjects count:', cls.subjects ? cls.subjects.length : 0);
    });
} catch (error) {
    console.error('Error reading classes:', error);
}