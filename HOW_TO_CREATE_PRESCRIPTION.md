# How to Create a Prescription - Step by Step Guide

## 📋 Prerequisites

Before creating a prescription, make sure:
1. ✅ Backend is running (`cd backend && npm start`)
2. ✅ Frontend is running (`cd frontend && npm run dev`)
3. ✅ You're logged in as a **Doctor**
4. ✅ There are patients in the database

---

## 🚀 Step-by-Step Guide

### Step 1: Login as Doctor

1. Open browser: `http://localhost:3002`
2. Click **"Doctor"** role
3. Enter credentials:
   - **Email:** `doctor@test.com`
   - **Password:** `doctor123`
4. Click **"Login"**

---

### Step 2: Navigate to Prescriptions Page

1. Look at the left sidebar
2. Click on **"Prescriptions"** menu item
3. You'll see the Prescriptions page

---

### Step 3: Get Patient ID

**IMPORTANT:** You need a patient ID before creating a prescription.

#### Option A: From Patients Page
1. Click **"Patients"** in the sidebar
2. You'll see a list of patients
3. Click on any patient
4. Copy the patient ID from:
   - The URL: `http://localhost:3002/doctor/patients/[PATIENT_ID]`
   - OR from the patient details page

#### Option B: From Browser Console
1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Type: `localStorage.getItem('token')`
4. Or run the verify script:
   ```bash
   cd backend
   node verifyData.js
   ```
5. Copy a patient ID from the output

**Example Patient ID:** `507f1f77bcf86cd799439011`

---

### Step 4: Click "New Prescription" Button

1. Go back to **Prescriptions** page
2. Click the **"+ New Prescription"** button (top right)
3. A form will appear

---

### Step 5: Fill in Patient ID

```
┌─────────────────────────────────────────┐
│ Patient ID                              │
│ ┌─────────────────────────────────────┐ │
│ │ 507f1f77bcf86cd799439011            │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**What to enter:**
- Paste the patient ID you copied in Step 3
- Example: `507f1f77bcf86cd799439011`

---

### Step 6: Fill in Diagnosis

```
┌─────────────────────────────────────────┐
│ Diagnosis                               │
│ ┌─────────────────────────────────────┐ │
│ │ Common Cold with Fever              │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**What to enter:**
- Describe the patient's condition
- Examples:
  - "Common Cold with Fever"
  - "Hypertension - Regular Checkup"
  - "Bacterial Infection"
  - "Seasonal Allergies"
  - "Type 2 Diabetes Management"

---

### Step 7: Add First Medicine

The form shows one medicine row by default:

```
┌─────────────────────────────────────────────────────────────┐
│ Medicines                              [+ Add Medicine]      │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [Medicine Name] [Dosage] [Frequency] [Duration]      [×]│ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**Fill in each field:**

#### Medicine Name:
```
┌──────────────────┐
│ Paracetamol      │
└──────────────────┘
```
- Enter the medicine name
- Examples: Paracetamol, Amoxicillin, Ibuprofen, Aspirin

#### Dosage:
```
┌──────────────────┐
│ 500mg            │
└──────────────────┘
```
- Enter the dosage amount
- Examples: 500mg, 250mg, 10mg, 5ml

#### Frequency:
```
┌──────────────────┐
│ 3 times daily    │
└──────────────────┘
```
- How often to take the medicine
- Examples:
  - "3 times daily"
  - "2 times daily"
  - "Once daily"
  - "Every 6 hours"
  - "Before meals"
  - "After meals"

#### Duration:
```
┌──────────────────┐
│ 5 days           │
└──────────────────┘
```
- How long to take the medicine
- Examples:
  - "5 days"
  - "7 days"
  - "2 weeks"
  - "1 month"
  - "Until finished"

---

### Step 8: Add More Medicines (Optional)

If you need to prescribe multiple medicines:

1. Click **"+ Add Medicine"** button
2. A new medicine row appears
3. Fill in all 4 fields for the new medicine
4. Repeat for each additional medicine

**Example with 2 medicines:**

```
┌─────────────────────────────────────────────────────────────┐
│ Medicines                              [+ Add Medicine]      │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Paracetamol | 500mg | 3 times daily | 5 days        [×]│ │
│ └─────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Amoxicillin | 250mg | 2 times daily | 7 days        [×]│ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

**To remove a medicine:**
- Click the **[×]** button on the right side of that medicine row

---

### Step 9: Add Notes (Optional)

```
┌─────────────────────────────────────────┐
│ Notes (Optional)                        │
│ ┌─────────────────────────────────────┐ │
│ │ Take after meals.                   │ │
│ │ Drink plenty of water.              │ │
│ │ Rest well.                          │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**What to enter:**
- Additional instructions for the patient
- Examples:
  - "Take after meals"
  - "Drink plenty of water"
  - "Avoid alcohol"
  - "Complete the full course"
  - "Rest well and stay hydrated"
  - "Return if symptoms worsen"

---

### Step 10: Submit the Prescription

1. Review all the information you entered
2. Make sure all required fields are filled:
   - ✅ Patient ID
   - ✅ Diagnosis
   - ✅ At least one medicine with all 4 fields
3. Click **"Create Prescription"** button
4. Wait for confirmation

---

## ✅ Success!

If successful:
- ✅ Form closes automatically
- ✅ New prescription appears in the list below
- ✅ You'll see the prescription with status "Pending"

---

## 📝 Complete Example

Here's a complete example with all fields filled:

```
┌─────────────────────────────────────────────────────────────┐
│ Create New Prescription                                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Patient ID                                                  │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 507f1f77bcf86cd799439011                                │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Diagnosis                                                   │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Common Cold with Fever and Sore Throat                  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Medicines                              [+ Add Medicine]     │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Paracetamol | 500mg | 3 times daily | 5 days        [×]│ │
│ └─────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Amoxicillin | 250mg | 2 times daily | 7 days        [×]│ │
│ └─────────────────────────────────────────────────────────┘ │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Cetirizine  | 10mg  | Once daily    | 5 days        [×]│ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ Notes (Optional)                                            │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Take Paracetamol after meals.                           │ │
│ │ Complete the full course of Amoxicillin.                │ │
│ │ Drink plenty of water and rest well.                    │ │
│ │ Return if fever persists after 3 days.                  │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                        [Cancel]  [Create Prescription]      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Quick Reference - Sample Data

### Sample Patient IDs:
To get real patient IDs, run:
```bash
cd backend
node verifyData.js
```

### Sample Diagnoses:
- "Common Cold with Fever"
- "Hypertension - Regular Checkup"
- "Type 2 Diabetes Management"
- "Seasonal Allergies"
- "Bacterial Infection"
- "Migraine Headache"
- "Gastritis"

### Sample Medicines:

| Medicine Name | Dosage | Frequency | Duration |
|--------------|--------|-----------|----------|
| Paracetamol | 500mg | 3 times daily | 5 days |
| Amoxicillin | 250mg | 2 times daily | 7 days |
| Ibuprofen | 400mg | 3 times daily | 3 days |
| Cetirizine | 10mg | Once daily | 5 days |
| Omeprazole | 20mg | Once daily | 14 days |
| Metformin | 500mg | 2 times daily | 30 days |
| Amlodipine | 5mg | Once daily | 30 days |
| Aspirin | 75mg | Once daily | 30 days |

### Sample Notes:
- "Take after meals. Drink plenty of water."
- "Complete the full course even if symptoms improve."
- "Avoid alcohol while taking this medication."
- "Take on an empty stomach, 30 minutes before breakfast."
- "Return for follow-up in 2 weeks."
- "Contact immediately if symptoms worsen."

---

## 🐛 Troubleshooting

### Error: "Patient not found"
**Solution:** 
- Make sure you're using a valid patient ID
- Run `node backend/verifyData.js` to get valid IDs
- Copy the exact ID without spaces

### Error: "All medicine fields are required"
**Solution:**
- Fill in ALL 4 fields for each medicine:
  - Name
  - Dosage
  - Frequency
  - Duration
- Don't leave any field empty

### Error: "At least one medicine is required"
**Solution:**
- Add at least one medicine
- Make sure all 4 fields are filled for that medicine

### Form doesn't submit
**Solution:**
- Check browser console (F12) for errors
- Make sure backend is running
- Check all required fields are filled
- Try refreshing the page

---

## 💡 Pro Tips

1. **Copy Patient ID First:** Always get the patient ID before opening the form
2. **Use Common Medicines:** Start with common medicines like Paracetamol, Amoxicillin
3. **Be Specific:** Use clear dosages like "500mg" not just "500"
4. **Add Instructions:** Use the notes field for important patient instructions
5. **Review Before Submit:** Double-check all information before clicking Create
6. **Check Console:** Keep browser console open (F12) to see any errors

---

## 📱 Mobile/Tablet Users

The form is responsive and works on mobile devices:
- Fields stack vertically
- Touch-friendly buttons
- Scrollable medicine list
- Same functionality as desktop

---

## ✅ Checklist Before Submitting

- [ ] Patient ID is filled (24-character ID)
- [ ] Diagnosis is filled
- [ ] At least one medicine added
- [ ] Medicine name is filled
- [ ] Medicine dosage is filled
- [ ] Medicine frequency is filled
- [ ] Medicine duration is filled
- [ ] Notes added (optional but recommended)
- [ ] All information reviewed
- [ ] Ready to click "Create Prescription"

---

## 🎉 After Creating

Once created successfully:
1. ✅ Prescription appears in the list
2. ✅ Status shows as "Pending"
3. ✅ Patient can view it in their dashboard
4. ✅ Pharmacy can see it and fulfill it

---

**Need Help?**
- Check backend console for detailed error messages
- Check browser console (F12) for frontend errors
- Refer to FINAL_FIX_GUIDE.md for setup issues
- Make sure you ran `node seedPharmacyData.js`

**Ready to create your first prescription!** 🚀
