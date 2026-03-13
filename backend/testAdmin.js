require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

// Admin credentials (created via createAdmin.js)
const ADMIN_EMAIL = 'admin@telemedicine.com';
const ADMIN_PASSWORD = 'admin123';

async function testAdminEndpoints() {
  try {
    console.log('🔐 Logging in as admin...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD
    });

    const token = loginResponse.data.token;
    console.log('✅ Login successful!');
    console.log('Token:', token.substring(0, 20) + '...');

    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };

    console.log('\n📊 Fetching admin stats...');
    const statsResponse = await axios.get(`${API_URL}/admin/stats`, config);
    console.log('✅ Admin Stats:');
    console.log(JSON.stringify(statsResponse.data, null, 2));

    console.log('\n👥 Fetching all users...');
    const usersResponse = await axios.get(`${API_URL}/admin/users`, config);
    console.log(`✅ Found ${usersResponse.data.length} users`);

    console.log('\n👨‍⚕️ Fetching doctors only...');
    const doctorsResponse = await axios.get(`${API_URL}/admin/users?role=doctor`, config);
    console.log(`✅ Found ${doctorsResponse.data.length} doctors`);

    console.log('\n📅 Fetching all appointments...');
    const appointmentsResponse = await axios.get(`${API_URL}/admin/appointments`, config);
    console.log(`✅ Found ${appointmentsResponse.data.length} appointments`);

    console.log('\n🎉 All admin endpoints working correctly!');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

testAdminEndpoints();
