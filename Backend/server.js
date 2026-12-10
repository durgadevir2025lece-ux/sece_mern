const dotenv = require('dotenv');
dotenv.config();
const app = require('./app');
const jwt = require('jsonwebtoken');
const connectDB = require('./config/db')
const http = require('http')
const {Server} = require('socket.io');
const server = http.createServer(app);
const {parse} = require('cookie');
const io = new Server(server,{
    cors:{
        origin:true,
        methods:['GET','POST','PUT','DELETE'],
        credentials:true,
        allowedHeaders:["Content-Type","Authorization"]
    }
});

io.use((socket, next) => {
   try {
        const token = socket.handshake.auth.token || 
            (socket.handshake.headers.authorization && socket.handshake.headers.authorization.split(' ')[1]);
        console.log("Socket token:", token);
        if (!token) {
            return next(new Error('No token, login first'));
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        socket.user = decoded;
        next();
    } catch(err) {
        console.log("Auth error:", err.message);
        next(new Error('Invalid token'));
    }
})

io.on('connection',(socket)=> {
  console.log("User Connected ");
  console.log("user id :",socket.user.id)


  socket.on('sendmessage',(data)=>{
    console.log("Message Received",data);
    io.emit('receiveMessage',{
        senderid : socket.user.id,
        message:data
    })
  })
//   socket.emit('message', `Hello ${socket.id}'`);
//   socket.on('welcome',(data)=>{
//       console.log(data);
//   })
  socket.on('disconnect',()=>{
      
      console.log("User Disconnected:",socket.user.id);
  })
})
const PORT = process.env.PORT || 3000;

const connectServer = async () => {
    try {
        await connectDB();
        server.listen(PORT,'0.0.0.0',() => {
    console.log(`Server is running on port : http://localhost:${PORT}`);

});
        
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
}


connectServer();