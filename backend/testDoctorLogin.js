require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testDoctorLogin() {
  console.log('\n🔐 Testing Doctor Login...\n');

  try {
    // Test login with primary doctor account
    console.log('📧 Attempting login with: doctor@test.com');
    const response = await axios.post(`${API_URL}/auth/login`, {
      email: 'doctor@test.com',
      password: 'doctor123'
    });

    if (response.data.token) {
      console.log('✅ Login successful!');
      console.log('\n👤 User Details:');
      console.log(`   Name: ${response.data.user.name}`);
      console.log(`   Email: ${response.data.user.email}`);
      console.log(`   Role: ${response.data.user.role}`);
      console.log(`   ID: ${response.data.user._id}`);
      console.log('\n🔑 Token received:', response.data.token.substring(0, 50) + '...');
      
      // Test accessing protected route
      console.log('\n🔒 Testing protected route access...');
      const dashboardResponse = await axios.get(`${API_URL}/doctors/stats`, {
        headers: {
          Authorization: `Bearer ${response.data.token}`
        }
      });
      
      console.log('✅ Protected route accessible!');
      console.log('📊 Doctor Stats:', dashboardResponse.data);
      
      return true;
    }
  } catch (error) {
    console.error('❌ Login failed:', error.response?.data?.message || error.message);
    return false;
  }
}

// Run the test
testDoctorLogin().then(success => {
  if (success) {
    console.log('\n✅ Doctor login is working correctly!');
    console.log('\n📝 You can now sign in at: http://localhost:3002');
    console.log('   Email: doctor@test.com');
    console.log('   Password: doctor123');
  } else {
    console.log('\n❌ Doctor login test failed. Please check the errors above.');
  }
  process.exit(success ? 0 : 1);
});
