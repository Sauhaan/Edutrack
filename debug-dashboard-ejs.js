require('dotenv').config();
const mongoose = require('mongoose');
const ejs = require('ejs');
const path = require('path');
const { getDashboard } = require('./controllers/teacherController');

async function debug() {
    await require('./config/database')();
    
    const req = {
        user: { id: (await require('./models/User').findOne({ role: 'teacher' })).id },
        flash: () => []
    };
    
    const res = {
        render: async (view, data) => {
            console.log('Got data keys:', Object.keys(data));
            try {
                const templatePath = path.join(__dirname, 'views', view + '.ejs');
                const html = await ejs.renderFile(templatePath, data);
                console.log('✅ Rendered successfully. Length:', html.length);
            } catch (err) {
                console.error('❌ EJS Error:', err);
            }
        },
        redirect: (url) => console.log('REDIRECT:', url)
    };
    
    await getDashboard(req, res);
    
    mongoose.connection.close();
}

debug();
