// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run with: mongosh --file crud.js

const studentDB = db.getSiblingDB("studentDB");

// Start with a fresh students collection for repeatable demo output
studentDB.students.drop();

// 1. CREATE: Insert five student records
print("=== 1. insertMany() - Insert 5 students ===");
printjson(
  studentDB.students.insertMany([
    { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
    { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
    { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
    { rollNo: "CSE104", name: "Meera", age: 19, branch: "ECE" },
    { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" },
  ])
);

// 2. READ: Find all students
print("\n=== 2. find() - All students ===");
printjson(studentDB.students.find({}, { _id: 0 }).toArray());

// 3. READ with comparison operator: Find students older than 20
print("\n=== 3. find({ age: { $gt: 20 } }) ===");
printjson(studentDB.students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

// 4. UPDATE: Update a student's age using $set
print("\n=== 4. updateOne({ rollNo: 'CSE102' }, { $set: { age: 22 } }) ===");
printjson(
  studentDB.students.updateOne(
    { rollNo: "CSE102" },
    { $set: { age: 22 } }
  )
);
print("Updated document:");
printjson(studentDB.students.findOne({ rollNo: "CSE102" }, { _id: 0 }));

// 5. DELETE: Delete one student
print("\n=== 5. deleteOne({ rollNo: 'CSE104' }) ===");
printjson(studentDB.students.deleteOne({ rollNo: "CSE104" }));

// 6. Verify remaining records
const remaining = studentDB.students.find({}, { _id: 0 }).toArray();
print(`\n=== 6. Remaining students (${remaining.length}) ===`);
printjson(remaining);
