const conn=require("./connection")
const pschema=require("./schema")
const card=require("./card")
const register=require("./register")
const express=require("express")
const bcrypt=require("bcrypt")
const app=express()
app.use(express.static("public"))
app.use(express.json())
const cors=require("cors")
app.use(cors())
const multer=require("multer")

const storage=multer.diskStorage({
      destination:(req,file,cb)=>{
         cb(null,"public/uploads/")
      },
      filename:(req,file,cb)=>{
         cb(null,file.originalname)
      }
})
const upload=multer({storage:storage}).single("image")
app.post("/",(req,resp)=>{
   upload(req,resp,(err)=>{
      if(err)
      {
        resp.send(err)
      }
      else{
          const data=new pschema({
            id:req.body.id,
            title:req.body.title,
            r_price:req.body.r_price,
            description:req.body.description,
            category:req.body.category,
            image:"http://localhost:4000/uploads/"+req.file.filename,
            availability:true
          })
          data.save()
          resp.send("Bahut bahut bhdhai ho")
      }
   })
})
app.get("/",async (req,resp)=>{
  const data=  await pschema.find()
  resp.send(data)
})

//FOR USER REGISTRATION 
app.post("/user/register",(req,resp)=>{
 
   upload(req,resp,async(err)=>{
      // var pass1=await bcrypt.hash(req.body.pass,10)
      if(err)
      {
        resp.send(err)
      }
      else{
        
          const data=new register({
            name:req.body.name,
            pass:req.body.pass,
            license_no:req.body.license_no,
            email:req.body.email,
            mobile:req.body.mobile
          })
          data.save()
          resp.send("Register ho gaya")
      }
   })
})

// TO GET ALL USER DATA
app.get("/user/register",async (req,resp)=>{
  const data=  await register.find()
  resp.send(data)
})


//TO DELETE ALL THE USER DATA
app.delete("/user/register",async (req,resp)=>{
  const data=  await register.deleteMany()
  resp.send("All Data delete sucefully")
   
})

//FOR USER LOGIN


app.post("/user/login", async (req, res) => {
  try {
    const { name, pass,license_no } = req.body;

    // Validate input
    if (!name || !pass || !license_no) {
      return res.status(400).json({ error: "Username , password and license_no are required" });
    }

    // Find user in DB
    const user = await register.findOne({ name });

    if (!user) {
      return res.status(404).json({ error: "User does not exist" });
    }

    // CHECK password
       if (user.pass !== pass) {
      return res.status(401).json({ error: "Wrong password" });
    }
     
// CHECK license_no
    if (user.license_no !== license_no) {
      return res.status(404).json({ error: "wrong license_no" });
    }

    // Login success
    return res.status(200).json({ message: "User login successful" });

  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

//TO GET USER DATA

app.get("/user/login/",async (req,resp)=>{
  const data=  await register.find({name:req.params.key})
  resp.send(data)
})

//FOR CARD DATA
app.post("/prd/card",(req,resp)=>{
   upload(req,resp,(err)=>{
      if(err)
      {
        resp.send(err)
      }
      else{
          const data=new card({
            id:req.body.id,
            title:req.body.title,
            r_price:req.body.r_price,
            image:req.body.image
          })
          data.save()
          resp.send("data save in card")
      }
   })
})

app.get("/:key",async (req,resp)=>{
  const data=  await pschema.find({id:req.params.key})
  resp.send(data);
})

//for category fetching the category wise datawith help of the params like from the drop down it takes the sedan and track it to the url

app.get("/category/:key",async (req,resp)=>{
  // console.log(req.params.key)
   const data=  await pschema.find({category:req.params.key})
   resp.send(data);
})

app.get("/prd/card",async (req,resp)=>{
  const data=  await card.find()
  resp.send(data)
})
app.delete("/prd/card/:key",async (req,resp)=>{
  const data=  await card.deleteOne({id:req.params.key})
  resp.send("Data delete sucefully")
   
})


app.listen(4000)
