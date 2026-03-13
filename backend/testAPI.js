const axios = require('axios');

async function testAPI() {
  try {
    console.log('\n🧪 Testing API Endpoints...\n');

    // Test appointments endpoint
    console.log('Testing GET /api/appointments...');
    const response = await axios.get('http://localhost:5000/api/appointments');
    
    console.log(`✅ Status: ${response.status}`);
    console.log(`✅ Appointments returned: ${response.data.length}`);
    
    if (response.data.length > 0) {
      console.log('\n📋 Sample Appointment:');
      const apt = response.data[0];
      console.log(`   Patient: ${apt.patient?.name || 'Unknown'}`);
      console.log(`   Doctor: ${apt.doctor?.name || 'Unknown'}`);
      console.log(`   Date: ${new Date(apt.date).toLocaleString()}`);
      console.log(`   Status: ${apt.status}`);
    }

    console.log('\n✅ API is working correctly!\n');
    console.log('You can now:');
    console.log('1. Open http://localhost:3000');
    console.log('2. Login with: doctor@test.com / doctor123');
    console.log('3. See the appointments on the dashboard\n');

  } catch (error) {
    console.error('❌ API Test Failed:', error.message);
    if (error.response) {
      console.error('Response:', error.response.data);
    }
  }
}

testAPI();
