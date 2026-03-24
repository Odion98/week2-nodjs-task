    // Question 1,create variable to store your name
    const obj = {
        name: "Henrietta",
        age: 20,
        country: "Nigeria"
    };
    const info1 = obj.name;
     const info2 = obj.age;
      const info3 = obj.country;

    const message = `My name is ${obj.name},i am ${obj.age} years old.I live in ${obj.country}`
    console.log(message)
    

    // 2.Make a variable about your favourite quote

    const food = "rice"
    const msg = `i love eating ${food}`
    console.log(msg.toLocaleUpperCase())
    console.log(msg.toLowerCase())


    // 3.Take a word and rearrange it in a reverse order

    let word = "I love my husband";
    let reversed = word.split('').reverse().join('');
    console.log(reversed)

    

   




    // 4.store the price of three items in different variables
    const rice = 50
    const beans = 30
    const yam = 70
    const total =  rice + beans + yam
    console.log(`the cost of the items is ${total}` )


    // 5 Find the average of the first 5 scores
    const maths = 10
     const english = 20
    const crs = 30
    const literature = 40
    const agric = 50
     const totalScore =  10 + 20 + 30 + 40 + 50 
     let average =  totalScore / 5
     console.log(`The average score is ${average}`)

    
    // 6 create an array of your 5 favourite food
    const fd = ["rice","moi moi","beans","yam", "indomie"]
    const a = fd[0]
    const e = fd[4]

    console.log(a)
     console.log(e)


// 7. add two more items to the list
     const fd1 = ["rice","moi moi","beans","yam", "indomie"]
    //  add to the begining
    fd1.unshift("spaghetti")
    console.log(fd1)

    //  add to the end
    fd1.push("eba")
     console.log(fd1)

    //  8.create 10 jss1 names
    const jss1Names = ["john", "james","mike","rina","odion","peter","andrew","henry","emma","mary" ]
    console.log(jss1Names)

    // 9.create 10 jss2 names
     const jss2Names = ["Isaac", "james","mike","rina","odion","peter","andrew","henry","emma","kamsi" ]
         console.log(jss2Names)

    // / 10.create 10 jss3 names
     const jss3Names = ["Jesse", "james","mike","rina","odion","peter","andrew","henry","emma","blessing" ]
         console.log(jss3Names)


