const http = require("http")
const {v4} = require("uuid")
const { readData, writeData } = require("./fileSystem/file-manager")
const option = {"Content-Type": "application/json", "Acscess-Control-Allow-origin": "*"}

const app = http.createServer((req, res) => {
  const reqId = req.url.split("/")[2]
/////GET
if (req.method === "GET" && req.url === "/get_all_students") {
  const students = readData("student.json")

  res.writeHead(200, option)
  res.end(JSON.stringify(students))
}

/////POST
if (req.method === "POST" && req.url === "/add_students") {
  req.on("data", (chunk) => {
  const { name, surname, age, profession } = JSON.parse(chunk)
  const fileData = readData("student.json")

  fileData.push({
    id: v4(),
    name,
    surname,
    age,
    profession
  })
  res.writeHead(201, option)
  writeData("student.json", fileData)
  res.end(JSON.stringify({
    message: "Added new student"
  }))
})
}

/////GET ONE
if (req.method === "GET" && req.url === "/get_one_student/" + reqId) {
  const students = readData("student.json")
  const foundedStudent = students.find((item) => item.id === reqId)

  if (!foundedStudent) {
    res.writeHead(404, option)
    return res.end(JSON.stringify({
      message: "Student not found"
    }))
  }
  res.writeHead(200, option)
  res.end(JSON.stringify(foundedStudent))
}

/////PUT
if (req.method === "PUT" && req.url === "/update_student/" + reqId) {
  req.on("data", (chunk) => {
  const { name, surname, age, profession } = JSON.parse(chunk)
  const fileData = readData("student.json")
  const foundedStudent = fileData.find((student) => student.id === reqId)
  if(!foundedStudent) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Student not found"
    }))
  }
    fileData.forEach((item) => {
      if(item.id === reqId) {
        item.name = name ? name : item.name
        item.surname = surname ? surname : item.surname
        item.age = age ? age : item.age
        item.profession = profession ? profession : item.profession
      }
    })
    writeData("student.json", fileData)
    res.writeHead(200, option)
    res.end(JSON.stringify( {
      message: "Update student"
    }))
  })
}

/////DELETE
if (req.method === "DELETE" && req.url === "/delete_student/" + reqId) {
  const students = readData("student.json")
  const foundedStudent = students.find((item) => item.id === reqId)
  if(!foundedStudent) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Student not found"
    }))
  }
  students.forEach((item, index) => {
    if(item.id === reqId) {
      students.splice(index, 1)
    }
  })
  writeData("student.json", students)
  res.writeHead(200, option)
  res.end(JSON.stringify({
    message: "Delete student"
  }))
}

//////////////////CAR///////////////////
/////GET
if (req.method === "GET" && req.url === "/get_all_car") {
  const cars = readData("car.json")

  res.writeHead(200, option)
  res.end(JSON.stringify(cars))
}

/////POST
if (req.method === "POST" && req.url === "/add_car") {
  req.on("data", (chunk) => {
  const { name, sum } = JSON.parse(chunk)
  const fileData = readData("car.json")

  fileData.push({
    id: v4(),
    name,
    sum
  })
  res.writeHead(201, option)
  writeData("car.json", fileData)
  res.end(JSON.stringify({
    message: "Added new car"
  }))
})
}

/////GET ONE
if (req.method === "GET" && req.url === "/get_one_car/" + reqId) {
  const cars = readData("car.json")
  const foundedCar = cars.find((item) => item.id === reqId)

  if (!foundedCar) {
    res.writeHead(404, option)
    return res.end(JSON.stringify({
      message: "Car not found"
    }))
  }
  res.writeHead(200, option)
  res.end(JSON.stringify(foundedCar))
}

/////PUT
if (req.method === "PUT" && req.url === "/update_car/" + reqId) {
  req.on("data", (chunk) => {
  const { name, sum } = JSON.parse(chunk)
  const fileData = readData("car.json")
  const foundedCar = fileData.find((car) => car.id === reqId)
  if(!foundedCar) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Car not found"
    }))
  }
    fileData.forEach((item) => {
      if(item.id === reqId) {
        item.name = name ? name : item.name
        item.sum = sum ? sum : item.sum
      }
    })
    writeData("car.json", fileData)
    res.writeHead(200, option)
    res.end(JSON.stringify( {
      message: "Update car"
    }))
  })
}

/////DELETE
if (req.method === "DELETE" && req.url === "/delete_car/" + reqId) {
  const cars = readData("car.json")
  const foundedCar = cars.find((item) => item.id === reqId)
  if(!foundedCar) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Car not found"
    }))
  }
   cars.forEach((item, index) => {
    if(item.id === reqId) {
      cars.splice(index, 1)
    }
  })
  writeData("car.json", cars)
  res.writeHead(200, option)
  res.end(JSON.stringify({
    message: "Delete cars"
  }))
}

//////////////////FLOWER///////////////////
/////GET
if (req.method === "GET" && req.url === "/get_all_flower") {
  const flowers = readData("flower.json")

  res.writeHead(200, option)
  res.end(JSON.stringify(flowers))
}

/////POST
if (req.method === "POST" && req.url === "/add_flower") {
  req.on("data", (chunk) => {
  const { name, sum } = JSON.parse(chunk)
  const fileData = readData("flower.json")

  fileData.push({
    id: v4(),
    name,
    sum
  })
  res.writeHead(201, option)
  writeData("flower.json", fileData)
  res.end(JSON.stringify({
    message: "Added new flower"
  }))
})
}

/////GET ONE
if (req.method === "GET" && req.url === "/get_one_flower/" + reqId) {
  const flower = readData("flower.json")
  const foundedFlower = flower.find((item) => item.id === reqId)

  if (!foundedFlower) {
    res.writeHead(404, option)
    return res.end(JSON.stringify({
      message: "Flower not found"
    }))
  }
  res.writeHead(200, option)
  res.end(JSON.stringify(foundedFlower))
}

/////PUT
if (req.method === "PUT" && req.url === "/update_flower/" + reqId) {
  req.on("data", (chunk) => {
  const { name, sum } = JSON.parse(chunk)
  const fileData = readData("flower.json")
  const foundedFlower = fileData.find((flower) => flower.id === reqId)
  if(!foundedFlower) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Flower not found"
    }))
  }
    fileData.forEach((item) => {
      if(item.id === reqId) {
        item.name = name ? name : item.name
        item.sum = sum ? sum : item.sum
      }
    })
    writeData("flower.json", fileData)
    res.writeHead(200, option)
    res.end(JSON.stringify( {
      message: "Update flower"
    }))
  })
}

/////DELETE
if (req.method === "DELETE" && req.url === "/delete_flower/" + reqId) {
  const flowers = readData("flower.json")
  const foundedFlower = flowers.find((item) => item.id === reqId)
  if(!foundedFlower) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Flower not found"
    }))
  }
   flowers.forEach((item, index) => {
    if(item.id === reqId) {
      flowers.splice(index, 1)
    }
  })
  writeData("flower.json", flowers)
  res.writeHead(200, option)
  res.end(JSON.stringify({
    message: "Delete flowers"
  }))
}

//////////////////FRUIT///////////////////
/////GET
if (req.method === "GET" && req.url === "/get_all_fruit") {
  const fruit = readData("fruit.json")

  res.writeHead(200, option)
  res.end(JSON.stringify(fruit))
}

/////POST
if (req.method === "POST" && req.url === "/add_fruit") {
  req.on("data", (chunk) => {
  const { name, sum } = JSON.parse(chunk)
  const fileData = readData("fruit.json")

  fileData.push({
    id: v4(),
    name,
    sum
  })
  res.writeHead(201, option)
  writeData("fruit.json", fileData)
  res.end(JSON.stringify({
    message: "Added new fruit"
  }))
})
}

/////GET ONE
if (req.method === "GET" && req.url === "/get_one_fruit/" + reqId) {
  const fruit = readData("fruit.json")
  const foundedFruit = fruit.find((item) => item.id === reqId)

  if (!foundedFruit) {
    res.writeHead(404, option)
    return res.end(JSON.stringify({
      message: "Fruit not found"
    }))
  }
  res.writeHead(200, option)
  res.end(JSON.stringify(foundedFruit))
}

/////PUT
if (req.method === "PUT" && req.url === "/update_fruit/" + reqId) {
  req.on("data", (chunk) => {
  const { name, sum } = JSON.parse(chunk)
  const fileData = readData("fruit.json")
  const foundedFruit = fileData.find((fruit) => fruit.id === reqId)
  if(!foundedFruit) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Fruit not found"
    }))
  }
    fileData.forEach((item) => {
      if(item.id === reqId) {
        item.name = name ? name : item.name
        item.sum = sum ? sum : item.sum
      }
    })
    writeData("fruit.json", fileData)
    res.writeHead(200, option)
    res.end(JSON.stringify( {
      message: "Update fruit"
    }))
  })
}

/////DELETE
if (req.method === "DELETE" && req.url === "/delete_fruit/" + reqId) {
  const fruit = readData("fruit.json")
  const foundedFruit = fruit.find((item) => item.id === reqId)
  if(!foundedFruit) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Fruit not found"
    }))
  }
   fruit.forEach((item, index) => {
    if(item.id === reqId) {
      fruit.splice(index, 1)
    }
  })
  writeData("fruit.json", fruit)
  res.writeHead(200, option)
  res.end(JSON.stringify({
    message: "Delete fruit"
  }))
}

//////////////////TEACHER///////////////////
/////GET
if (req.method === "GET" && req.url === "/get_all_teacher") {
  const teacher = readData("teacher.json")

  res.writeHead(200, option)
  res.end(JSON.stringify(teacher))
}

/////POST
if (req.method === "POST" && req.url === "/add_teacher") {
  req.on("data", (chunk) => {
  const { name, surname, profession } = JSON.parse(chunk)
  const fileData = readData("teacher.json")

  fileData.push({
    id: v4(),
    name,
    surname,
    profession
  })
  res.writeHead(201, option)
  writeData("teacher.json", fileData)
  res.end(JSON.stringify({
    message: "Added new teacher"
  }))
})
}

/////GET ONE
if (req.method === "GET" && req.url === "/get_one_teacher/" + reqId) {
  const teacher = readData("teacher.json")
  const foundedTeacher = teacher.find((item) => item.id === reqId)

  if (!foundedTeacher) {
    res.writeHead(404, option)
    return res.end(JSON.stringify({
      message: "Teacher not found"
    }))
  }
  res.writeHead(200, option)
  res.end(JSON.stringify(foundedTeacher))
}

/////PUT
if (req.method === "PUT" && req.url === "/update_teacher/" + reqId) {
  req.on("data", (chunk) => {
  const { name, surname, profession } = JSON.parse(chunk)
  const fileData = readData("teacher.json")
  const foundedTeacher = fileData.find((teacher) => teacher.id === reqId)
  if(!foundedTeacher) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Teacher not found"
    }))
  }
    fileData.forEach((item) => {
      if(item.id === reqId) {
        item.name = name ? name : item.name
        item.surname = surname ? surname : item.surname
        item.profession = profession ? profession : item.profession
      }
    })
    writeData("teacher.json", fileData)
    res.writeHead(200, option)
    res.end(JSON.stringify( {
      message: "Update teacher"
    }))
  })
}

/////DELETE
if (req.method === "DELETE" && req.url === "/delete_teacher/" + reqId) {
  const teacher = readData("teacher.json")
  const foundedTeacher = teacher.find((item) => item.id === reqId)
  if(!foundedTeacher) {
    res.writeHead(404, option)
    return res.end(JSON.stringify( {
      message: "Teacher not found"
    }))
  }
   teacher.forEach((item, index) => {
    if(item.id === reqId) {
      teacher.splice(index, 1)
    }
  })
  writeData("teacher.json", teacher)
  res.writeHead(200, option)
  res.end(JSON.stringify({
    message: "Delete teacher"
  }))
}


})

app.listen(3000, () => {
  console.log("ishladi");
})