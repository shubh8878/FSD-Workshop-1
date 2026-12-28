// Experiment 7: MongoDB Database and Collection Setup
// Run with: mongosh < setup.js

const studentDB = db.getSiblingDB("studentDB");

// Clean slate if re-running locally
studentDB.dropDatabase();

// Create students collection
print("studentDB> db.createCollection('students')");
printjson(studentDB.createCollection("students"));

// Insert one sample student document
print("\nstudentDB> db.students.insertOne({ rollNo: 'CSE001', name: 'Aarav Sharma', age: 20, branch: 'CSE' })");
printjson(
  studentDB.students.insertOne({
    rollNo: "CSE001",
    name: "Aarav Sharma",
    age: 20,
    branch: "CSE",
  })
);

// Inspect databases and collections
print("\nstudentDB> show dbs");
printjson(studentDB.adminCommand({ listDatabases: 1 }).databases.map((d) => ({ name: d.name, sizeOnDisk: d.sizeOnDisk })));

print("\nstudentDB> show collections");
printjson(studentDB.getCollectionNames());

// Retrieve the inserted document
print("\nstudentDB> db.students.find()");
printjson(studentDB.students.find().toArray());
