# Prescription Creation - Quick Guide

## 🚀 5-Minute Quick Start

### 1. Get Patient ID (Choose One Method)

**Method A - From Patients Page:**
```
Sidebar → Patients → Click any patient → Copy ID from URL
```

**Method B - From Console:**
```bash
cd backend
node verifyData.js
# Copy a patient ID from output
```

---

### 2. Open Prescription Form

```
Sidebar → Prescriptions → Click "+ New Prescription"
```

---

### 3. Fill the Form

```
┌─────────────────────────────────────────┐
│ Patient ID:                             │
│ [507f1f77bcf86cd799439011]             │ ← Paste patient ID
│                                         │
│ Diagnosis:                              │
│ [Common Cold with Fever]                │ ← Describe condition
│                                         │
│ Medicine 1:                             │
│ Name:      [Paracetamol]                │ ← Medicine name
│ Dosage:    [500mg]                      │ ← Amount
│ Frequency: [3 times daily]              │ ← How often
│ Duration:  [5 days]                     │ ← How long
│                                         │
│ [+ Add Medicine] ← Click for more       │
│                                         │
│ Notes:                                  │
│ [Take after meals. Drink water.]        │ ← Instructions
│                                         │
│         [Cancel] [Create Prescription]  │
└─────────────────────────────────────────┘
```

---

### 4. Submit

Click **"Create Prescription"** → Done! ✅

---

## 📋 Copy-Paste Examples

### Example 1: Common Cold
```
Patient ID: [Get from patients page]
Diagnosis: Common Cold with Fever

Medicine 1:
- Name: Paracetamol
- Dosage: 500mg
- Frequency: 3 times daily
- Duration: 5 days

Medicine 2:
- Name: Amoxicillin
- Dosage: 250mg
- Frequency: 2 times daily
- Duration: 7 days

Notes: Take after meals. Drink plenty of water. Rest well.
```

### Example 2: Hypertension
```
Patient ID: [Get from patients page]
Diagnosis: Hypertension - Regular Checkup

Medicine 1:
- Name: Amlodipine
- Dosage: 5mg
- Frequency: Once daily
- Duration: 30 days

Notes: Take in the morning. Monitor blood pressure daily.
```

### Example 3: Diabetes
```
Patient ID: [Get from patients page]
Diagnosis: Type 2 Diabetes Management

Medicine 1:
- Name: Metformin
- Dosage: 500mg
- Frequency: 2 times daily
- Duration: 30 days

Notes: Take with meals. Follow diet plan. Check blood sugar regularly.
```

---

## ⚡ Quick Tips

1. **Always get Patient ID first** before opening form
2. **Fill ALL 4 fields** for each medicine (Name, Dosage, Frequency, Duration)
3. **Use "+ Add Medicine"** button for multiple medicines
4. **Click [×]** to remove a medicine
5. **Add notes** for patient instructions

---

## 🎯 Common Medicines Reference

| Medicine | Dosage | Frequency | Duration |
|----------|--------|-----------|----------|
| Paracetamol | 500mg | 3x daily | 5 days |
| Amoxicillin | 250mg | 2x daily | 7 days |
| Ibuprofen | 400mg | 3x daily | 3 days |
| Cetirizine | 10mg | Once daily | 5 days |
| Omeprazole | 20mg | Once daily | 14 days |
| Metformin | 500mg | 2x daily | 30 days |
| Amlodipine | 5mg | Once daily | 30 days |

---

## ❌ Common Errors & Fixes

| Error | Fix |
|-------|-----|
| "Patient not found" | Use valid patient ID from database |
| "All medicine fields required" | Fill Name, Dosage, Frequency, Duration |
| "At least one medicine required" | Add at least 1 complete medicine |
| Form won't submit | Check console (F12), verify all fields |

---

## ✅ Before Clicking Submit

- [ ] Patient ID filled (24 characters)
- [ ] Diagnosis filled
- [ ] At least 1 medicine with all 4 fields
- [ ] Notes added (optional)
- [ ] Everything reviewed

---

## 🎉 Success Indicators

After submitting:
- ✅ Form closes
- ✅ Prescription appears in list
- ✅ Status shows "Pending"
- ✅ No error messages

---

**That's it! You're ready to create prescriptions!** 🚀

For detailed guide, see: `HOW_TO_CREATE_PRESCRIPTION.md`
