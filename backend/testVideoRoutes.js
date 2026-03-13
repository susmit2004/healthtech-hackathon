require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testVideoRoutes() {
  console.log('\n🧪 Testing Video Routes...\n');

  try {
    // Step 1: Login as doctor to get token
    console.log('1️⃣ Logging in as doctor...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: 'doctor@test.com',
      password: 'doctor123'
    });

    const token = loginResponse.data.token;
    console.log('✅ Login successful, token received\n');

    // Step 2: Get appointments
    console.log('2️⃣ Fetching appointments...');
    const appointmentsResponse = await axios.get(`${API_URL}/appointments`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const appointments = appointmentsResponse.data;
    console.log(`✅ Found ${appointments.length} appointments\n`);

    if (appointments.length === 0) {
      console.log('❌ No appointments found. Cannot test video routes.');
      return;
    }

    const appointmentId = appointments[0]._id;
    console.log(`📋 Using appointment ID: ${appointmentId}\n`);

    // Step 3: Test create-room endpoint
    console.log('3️⃣ Testing /video/create-room endpoint...');
    try {
      const createRoomResponse = await axios.post(
        `${API_URL}/video/create-room`,
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log('✅ Create room successful!');
      console.log('   Room ID:', createRoomResponse.data.roomId);
      console.log('   Video Call ID:', createRoomResponse.data.videoCallId);
      console.log('   App ID:', createRoomResponse.data.appID);
      console.log('   Token:', createRoomResponse.data.token.substring(0, 50) + '...\n');

      const videoCallId = createRoomResponse.data.videoCallId;
      const roomId = createRoomResponse.data.roomId;

      // Step 4: Test end-call endpoint
      console.log('4️⃣ Testing /video/end-call endpoint...');
      const endCallResponse = await axios.post(
        `${API_URL}/video/end-call`,
        { appointmentId, videoCallId, duration: 120 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log('✅ End call successful!');
      console.log('   Message:', endCallResponse.data.message);
      console.log('   Video Call ID:', endCallResponse.data.videoCallId, '\n');

      // Step 5: Test call-history endpoint
      console.log('5️⃣ Testing /video/call-history endpoint...');
      const historyResponse = await axios.get(`${API_URL}/video/call-history`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      console.log('✅ Call history retrieved!');
      console.log(`   Total calls: ${historyResponse.data.length}\n`);

      console.log('✅ All video routes are working correctly!\n');

    } catch (error) {
      if (error.response) {
        console.error('❌ API Error:', error.response.status, error.response.data);
      } else {
        console.error('❌ Error:', error.message);
      }
    }

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testVideoRoutes();
