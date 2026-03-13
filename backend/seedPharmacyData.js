require("dotenv").config();
const mongoose = require("mongoose");
const Pharmacy = require("./server/models/Pharmacy");
const Medicine = require("./server/models/Medicine");

const seedPharmacyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Clear existing data
    await Pharmacy.deleteMany({});
    await Medicine.deleteMany({});
    console.log("Cleared existing pharmacy and medicine data");

    // Create pharmacies
    const pharmacies = await Pharmacy.insertMany([
      {
        name: "MedPlus Pharmacy",
        location: "123 Main Street, Downtown",
        phone: "+1-555-0101"
      },
      {
        name: "HealthCare Pharmacy",
        location: "456 Oak Avenue, Uptown",
        phone: "+1-555-0102"
      },
      {
        name: "City Pharmacy",
        location: "789 Pine Road, Midtown",
        phone: "+1-555-0103"
      }
    ]);

    console.log(`✅ Created ${pharmacies.length} pharmacies`);

    // Create medicines for each pharmacy
    const medicines = [];
    
    // Common medicines list
    const medicineList = [
      { name: "Paracetamol 500mg", price: 5.99, stock: 150 },
      { name: "Amoxicillin 250mg", price: 12.99, stock: 80 },
      { name: "Ibuprofen 400mg", price: 7.99, stock: 120 },
      { name: "Aspirin 75mg", price: 4.99, stock: 200 },
      { name: "Omeprazole 20mg", price: 15.99, stock: 90 },
      { name: "Metformin 500mg", price: 8.99, stock: 110 },
      { name: "Amlodipine 5mg", price: 10.99, stock: 75 },
      { name: "Atorvastatin 10mg", price: 18.99, stock: 65 },
      { name: "Cetirizine 10mg", price: 6.99, stock: 140 },
      { name: "Azithromycin 500mg", price: 22.99, stock: 45 },
      { name: "Ciprofloxacin 500mg", price: 14.99, stock: 55 },
      { name: "Doxycycline 100mg", price: 11.99, stock: 60 },
      { name: "Losartan 50mg", price: 13.99, stock: 70 },
      { name: "Levothyroxine 50mcg", price: 9.99, stock: 85 },
      { name: "Pantoprazole 40mg", price: 16.99, stock: 95 },
      { name: "Ranitidine 150mg", price: 7.99, stock: 100 },
      { name: "Salbutamol Inhaler", price: 25.99, stock: 40 },
      { name: "Insulin Glargine", price: 89.99, stock: 25 },
      { name: "Vitamin D3 1000IU", price: 12.99, stock: 180 },
      { name: "Multivitamin Tablets", price: 15.99, stock: 160 }
    ];

    // Add medicines to each pharmacy
    for (const pharmacy of pharmacies) {
      for (const med of medicineList) {
        // Vary stock levels slightly for each pharmacy
        const stockVariation = Math.floor(Math.random() * 20) - 10;
        medicines.push({
          name: med.name,
          price: med.price,
          stock: Math.max(5, med.stock + stockVariation), // Ensure minimum stock of 5
          pharmacy: pharmacy._id
        });
      }
    }

    await Medicine.insertMany(medicines);
    console.log(`✅ Created ${medicines.length} medicines across all pharmacies`);

    // Display summary
    console.log("\n📊 Summary:");
    console.log(`   Pharmacies: ${pharmacies.length}`);
    console.log(`   Medicines: ${medicines.length}`);
    console.log(`   Medicines per pharmacy: ${medicines.length / pharmacies.length}`);

    // Display pharmacy details
    console.log("\n🏥 Pharmacies Created:");
    for (const pharmacy of pharmacies) {
      const medCount = await Medicine.countDocuments({ pharmacy: pharmacy._id });
      const lowStock = await Medicine.countDocuments({ 
        pharmacy: pharmacy._id, 
        stock: { $lt: 50 } 
      });
      console.log(`   - ${pharmacy.name}`);
      console.log(`     Location: ${pharmacy.location}`);
      console.log(`     Phone: ${pharmacy.phone}`);
      console.log(`     Medicines: ${medCount}`);
      console.log(`     Low Stock Items: ${lowStock}`);
    }

    console.log("\n✅ Pharmacy data seeded successfully!");
    console.log("You can now login as pharmacy and see the data.");
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

seedPharmacyData();
