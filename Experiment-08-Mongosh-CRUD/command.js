//use mongodb
use studentDB
db.students.deleteMany({})   // clears old practice records

db.students.insertMany([
  { rollNo: "ECE101", name: "Aarav", age: 20, branch: "ECE" },
  { rollNo: "ECE102", name: "Diya", age: 21, branch: "ECE" },
  { rollNo: "ECE103", name: "Kabir", age: 22, branch: "ECE" },
  { rollNo: "ECE104", name: "Meera", age: 19, branch: "ECE" },
  { rollNo: "ECE105", name: "Rohan", age: 23, branch: "ECE" }
])

db.students.find()
db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ rollNo: "ECE102" }, { $set: { age: 22 } })
db.students.findOne({ rollNo: "ECE102" })
db.students.deleteOne({ rollNo: "ECE104" })
db.students.find()