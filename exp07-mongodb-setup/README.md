# Experiment 7: MongoDB Database and Collection Setup

- **Course Outcome:** CO4
- **Knowledge Level:** K3

## Aim

Install or access MongoDB locally or through MongoDB Atlas and create a database named `studentDB` with a collection named `students`.

## Files

- `setup.js` – `mongosh` script to create `studentDB`, create the `students` collection, insert a sample student document, and verify databases/collections.

## Steps to Run

### Option A: Local MongoDB / Docker

```bash
# Ensure MongoDB is running (or via Docker):
docker run -d --name fsd-mongo -p 27017:27017 mongo:7

# Run the setup script with mongosh:
mongosh < setup.js
# or inside Docker:
docker exec -i fsd-mongo mongosh --quiet < setup.js
```

### Option B: Interactive `mongosh` Commands

```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
})
show dbs
show collections
db.students.find()
```

### Option C: MongoDB Atlas

1. Create a free cluster in MongoDB Atlas.
2. Create a database user and add your IP address to Network Access.
3. Copy the `mongosh` connection string and run the same commands above.

## Result

The `studentDB` database and `students` collection were created successfully, a sample student document (`CSE001 – Aarav Sharma`) was inserted, and `show dbs`, `show collections`, and `db.students.find()` confirmed persistence.

Output screenshot: [`../output/exp07.png`](../output/exp07.png)
