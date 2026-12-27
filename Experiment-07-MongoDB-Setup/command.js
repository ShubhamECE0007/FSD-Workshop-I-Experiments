// Experiment 07: MongoDB database and collection setup (run in mongosh)

use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "ECE001", name: "Aarav", age: 20, branch: "ECE" })
db.students.find()
show collections
show dbs