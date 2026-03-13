require('dotenv').config();
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

// Patient credentials
const PATIENT_EMAIL = 'patient1@test.com';
const PATIENT_PASSWORD = 'patient123';

async function testHealthRecords() {
  try {
    console.log('🔐 Logging in as patient...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: PATIENT_EMAIL,
      password: PATIENT_PASSWORD
    });

    const token = loginResponse.data.token;
    console.log('✅ Login successful!');

    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };

    console.log('\n📊 Fetching patient stats...');
    const statsResponse = await axios.get(`${API_URL}/health-records/my-stats`, config);
    console.log('✅ Stats:', statsResponse.data);

    console.log('\n📋 Fetching my health records...');
    const recordsResponse = await axios.get(`${API_URL}/health-records/my-records`, config);
    console.log(`✅ Found ${recordsResponse.data.length} records`);

    console.log('\n➕ Creating new health record...');
    const newRecord = {
      diagnosis: 'Test Diagnosis - Cough',
      reports: ['Blood Test', 'X-Ray'],
      date: new Date()
    };
    
    const createResponse = await axios.post(`${API_URL}/health-records`, newRecord, config);
    console.log('✅ Record created:', createResponse.data);

    console.log('\n📋 Fetching records again...');
    const updatedRecords = await axios.get(`${API_URL}/health-records/my-records`, config);
    console.log(`✅ Now have ${updatedRecords.data.length} records`);

    console.log('\n🎉 All health record endpoints working correctly!');

  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('URL:', error.config?.url);
    }
  }
}

testHealthRecords();
