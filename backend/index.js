
const express = require("express")
const jwt = require('jsonwebtoken')
const {authMiddleware} = require('./middleware')
const app= express()
const port =3000
app.use(express.json())

let USER_ID = 1;
let ORGANATION_ID = 1;
let BOARD_ID = 1;
let ISSUES_ID = 1;
const USERS=[
    {
        id:1,
        userName:'Dheeraj',
        password:'Dheeraj@123'
    },
      {
        id:1,
        userName:'Supriya',
        password:'Supriya@123'
    }
]

const ORGANIZATIONS=[
    {
        id:1,
        title:"dk_org",
        description:'Exprementing',
        admin:1,
        member:[2]
    },
        {
        id:2,
        title:"ss_org",
        description:'Exprementing',
        admin:1,
        member:[]
    }
]

const BOARDS=[
    {
        id:1,
        title:"SS beauti parlor",
        organisationId:1
    }
]

const ISSUES=[
    {
        id:1,
        title:'Add dark mode',
        boardId:1,
        state: "IN_PROGRESS"
    },
        {
        id:2,
        title:'Allow admin to create more courses',
        boardId:1,
        state: "IN_PROGRESS"
    }
]


//CREATE route

app.post('/signup',(req,res)=>{
   const userName = req.body.userName;
   const password = req.body.password;

   const user = USERS.find(u => u.userName === userName)

   if(user){
    res.status(411).json({
        message:"The user is already exist."
    })
   }else{
    res.status(200).json({
        message:" User is created successfully."
    })
    USERS.push[{
        id:USER_ID++,
        userName:userName,
        password:password
    }]
   }
})

app.post('/signin',(req,res)=>{
   const userName = req.body.userName;
   const password = req.body.password;

   const user = USERS.find(u => u.userName === userName && u.password === password)

   if(!user){
    res.status(403).json({
        message:"Incorrect credentials"
    })
   }
  const token= jwt.sign({
     userId: user?.id
   },"atlasionsupersecret3454645password")

   res.json({
    token
   })
})

//AUTHENTICATED ROUTE-MIDDLEWARE
app.post('/organisation',authMiddleware,(req,res)=>{
        const userId= req.userId;
        ORGANIZATIONS.push[{
            id:ORGANATION_ID++,
            title:req.body.title,
            description:req.body.description,
            admin:userId,
            member:[]
        }]

        res.status(200).json({
         id:ORGANISATION_ID -1,
         message:'Org. created'
        })
})

app.post('/add-member-to-organisation',authMiddleware,(req,res)=>{
       const userID= req.userId;
       const organisationId= req.body.organisationId;
       const memberUserUserName= req.body.memberUserUserName;
       
       const organisation = ORGANIZATIONS.find(org=> org.id=== organisationId);

       if(!organisation || organisation.admin !==userid){
        res.status(411).json({
            message:"Either this org doesn't exist or you are not an admin of this org"
        })
        return;
       }

       const memberUser = USERS.find(user=>user.userName===memberUserUserName);

       if(!memberUser){
        res.status(411).json({
            message:"No user with this userName exists in our db"
        })
        return;
       }

       organisation.members.push(memberUser.id)
       res.json({
        message:"New member added!"
       })
})

app.post('/boards',(req,res)=>+{

})

app.post('/issue',(req,res)=>{

})

// GET endpoints

app.get('./organozation',authMiddleware,(req,res)=>{
    const userIs= req.userID;
    const organisationId= req.query.organisationId;
    const organization = ORGANIZATION.find(org => org.id===organisationId)

    if(!organization || organization.admin !== userId){
        res.status(411).json({
            message: "Either this org doesn't exist or you are not an admin of this org."
        })
        return;
    }

    res.json({
        organization:{
            ...organization,
            members: organization.member.map(memberId=>{
                const user= USER.find(user=>user.id === memberId)
                return{
                    id: user.id,
                    userName: user.userName
                }
            })
        }
    })
})
app.get('/boards',(req,res)=>{

})

app.get('/issues',(req,res)=>{

})

app.get('/members',(req,res)=>{

})

//UPDATE
app.put('/issues',(req,res)=>{

})

//DELETE

app.delete('/member',(req,res)=>{
       const userID= req.userId;
       const organisationId= req.body.organisationId;
       const memberUserUserName= req.body.memberUserUserName;
       
       const organisation = ORGANIZATIONS.find(org=> org.id=== organisationId);

       if(!organisation || organisation.admin !==userid){
        res.status(411).json({
            message:"Either this org doesn't exist or you are not an admin of this org"
        })
        return;
       }

       const memberUser = USERS.find(user=>user.userName===memberUserUserName);

       if(!memberUser){
        res.status(411).json({
            message:"No user with this userName exists in our db"
        })
        return;
       }

       organisation.members = organisation.member.filter(id !== memberUser.id)
       res.json({
        message:"Member deleted successfully"
       })
})




app.listen(port,()=>{
    console.log(`The server starts on port http://localhost:${port}`)
})