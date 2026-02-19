const dbConnection =require('../db/dbConfig')
const bcrypt=require('bcrypt')

const { StatusCodes } =require("http-status-codes")
 async function register(req,res){
   const {username,firstname,lastname,email,password}=req.body;

   if(!email ||!password||!firstname||!lastname||!username){
    return res.status(StatusCodes.BAD_REQUEST).json({msg:"please enter all the required fields"})
   }

   try{

    const [user]=await dbConnection.query("select username,userid from users where username=? or email=?",[username,email])

     if(user.length >0 ){
        return res.status(StatusCodes.BAD_REQUEST).json({msg:"uer already registerd"})
     }
     if(password.length <8){
        return res.status(StatusCodes.BAD_REQUEST).json({msg:"the password must be at least 9 character"})
     }

//encrypt password

  const salt = await bcrypt.genSalt(10);  
const hashedPassword = await bcrypt.hash(password, salt);

await dbConnection.query(
  "INSERT INTO users (username,firstname,lastname,email,password) VALUES(?,?,?,?,?)",
  [username, firstname, lastname, email, hashedPassword]
);


    return res.status(StatusCodes.CREATED).json({msg:"user registerd"})

   }catch(error){
    console.log(error.message)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg:"something went wrong,try again later!"})
   }
}
 function login (req,res){
    res.send("register user")
}
function checkUser(req,res){
    res.send("register user")
}

module.exports={register,login,checkUser}