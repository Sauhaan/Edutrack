require('dotenv').config();
const mongoose = require('mongoose');
const { getDashboard } = require('./controllers/teacherController');

async function debug() {
    await require('./config/database')();
    
    const req = {
        user: { id: (await require('./models/User').findOne({ role: 'teacher' })).id },
        flash: () => []
    };
    
    const res = {
        render: (view, data) => console.log('RENDER:', view, Object.keys(data)),
        redirect: (url) => console.log('REDIRECT:', url)
    };
    
    await getDashboard(req, res);
    
    mongoose.connection.close();
}

debug();
