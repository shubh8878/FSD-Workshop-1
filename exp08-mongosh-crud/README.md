# Experiment 8: MongoDB CRUD Operations Using `mongosh`

- **Course Outcome:** CO4
- **Knowledge Level:** K3

## Aim

On `studentDB.students`, insert five student records, find students older than 20 using `$gt`, update a student's age using `$set`, and delete one student.

## Files

- `crud.js` – `mongosh` script demonstrating `insertMany()`, `find()`, `$gt`, `updateOne()` with `$set`, `findOne()`, and `deleteOne()`.

## Steps to Run

```bash
# Local mongosh:
mongosh --file crud.js

# Or with Docker:
docker cp crud.js fsd-mongo:/tmp/exp08-crud.js
docker exec fsd-mongo mongosh --quiet --file /tmp/exp08-crud.js
```

## Operations Performed

1. **Insert (Create):** `insertMany()` adds 5 student records (`CSE101`–`CSE105`).
2. **Read (All):** `find()` displays all inserted student documents.
3. **Read (Filter):** `find({ age: { $gt: 20 } })` retrieves students older than 20.
4. **Update:** `updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } })` updates Diya's age from 21 to 22.
5. **Delete:** `deleteOne({ rollNo: "CSE104" })` removes Meera's record, leaving 4 documents.

## Result

All CRUD operations executed successfully on `studentDB.students` using `mongosh`, verified by the query outputs and final collection count of 4 documents.

Output screenshot: [`../output/exp08.png`](../output/exp08.png)
