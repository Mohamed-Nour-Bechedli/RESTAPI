const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const app = express();
app.use(express. json());
const user = require('./model/User');

// get all the users
const getAllUsers = async (req,res) => {
    try {
        const users = await user.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error : "get all users failed"});
    }
}

// get one user by id
const getOneUser = async (req,res) => {
    try {
        const oneuser = await user.findById(req.params.id);
        if(!oneuser) {
            return res. status(404).json({ error : "user not found"});
        }
        res.json(oneuser);
    } catch (error) {
        res.status(500).json({ error : "get the user failed"});
    }
}

// create a user
const createUser = async (req, res) => {
    try {
        const newUser = await user.create(req.body);
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error : "create user failed"});
    }
}


// update a user
const updateUser=async(req,res)=>{
  try {
    const users=await user.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(!users){
      res.status(404).json({error:"teacher not found "})
    }
    res.json(users)
  } catch (error) {
   res.status(500).json({error:"failed to delete teacher"})
  }
}

// delete a user 
const deleteUser = async (req, res) => {
    try {
        const users = await user.findByIdAndDelete(req.params.id);
        if (!users) {
            return res.status(404).json({ error : "user not found"});
        }
        res.json(users);
    } catch (error) {
        res.status(500).json({ error : "delete the user failed"});
    }
}

app.post('/create', createUser);
app.get('/getall', getAllUsers);
app.get('/getone/:id', getOneUser);
app.put('/update/:id', updateUser);
app.delete('/delete/:id', deleteUser);




// connect to the database
mongoose.connect('mongodb://localhost:27017/restApi')
    .then(() => console.log('connected to the database'))
    .catch((err) => console.log(err));




const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})