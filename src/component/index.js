// It's a server component that fetches user data and allows adding and deleting users.
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

// middlewere
app.use(cors())
app.use(express.json())

// simpleDbUser
// T4MMAR9rfBJkFqDm
const uri = "mongodb+srv://simpleDbUser:T4MMAR9rfBJkFqDm@cluster0.fqjmyg3.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/',(req,res)=>{
    res.send("hello world 3000 server is running");
})

async function run() {
    try{
        await client.connect()

        const userDB = client.db('userDB');
        const userCollection = userDB.collection('users');

        // Read kortese
      app.get('/users',async(req,res)=>{
        const cursor = userCollection.find();
        const result = await cursor.toArray();
        res.send(result);
      })
      // Read User Details
      app.get('/users/:id',async(req,res)=>{
        const id = req.params.id;
        console.log('need user with id ',id);
        const query = {_id: new ObjectId(id)}
        const result = await userCollection.findOne(query);
        res.send(result)
      })

        // add data into database 
        app.post('/users',async(req,res)=>{
          // console.log("hitting the user")
          const newUser = req.body;
          console.log("user info:",newUser)
          const result = await userCollection.insertOne(newUser);
          res.send(result);
        })
        // Update user data
        app.patch('/users/:id',async(req,res)=>{
          const id = req.params.id;
          const updatedUser = req.body;
          const query = {_id: new ObjectId(id)}
          const update = {
            $set: {
              name : updatedUser.name,
              email : updatedUser.email
            }
          }
          const options={}
          const result = await userCollection.updateOne(query,update,options)
          res.send(result)
        })
        
        // Data delete kortese
        app.delete('/users/:id',async(req,res)=>{
          console.log(req.params.id)
          const id = req.params.id;
          const query = {_id : new ObjectId(id)}
          const result = await userCollection.deleteOne(query);
          res.send(result)
        })
        await client.db('admin').command({ping : 1});
        console.log("Pinged your deployment. You successfully connected to MOngoDB");
    }
    finally{

    }
}
run().catch(console.dir)

app.listen(port,()=>{
    console.log("Data is loading from database");
})


