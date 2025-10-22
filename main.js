// console.log("Hello from NodeJs");
//
// console.log(__dirname);
// console.log(__filename);
// console.log(process.cwd());
//
//
// const {a,myFunc}=require('./services/test')
//
// console.log(a);
// myFunc()
//
// //node main.js

///////////////////////////////////////////////
//http
/////////////////////////////////////////
// const http=require('node:http');
//
// const server=http.createServer((req,res)=>{
//     res.writeHead(200,{'Content-Type': 'application/json'});
//     if (req.url==='/cars'){
//         switch (req.method){
//             case "GET":
//                 return res.end(JSON.stringify({data: "my cars"}));
//          case "POST":
//              return res.end(JSON.stringify({data:"Want to create car"}));
//         }
//     }
//
// })
//
// server.listen(3000);


////////////////////////////////////////////////////////////////////////
////path
////////////////////////////////////////////////////////////////////////
// const path=require("node:path");
//
// const filePath=path.join(process.cwd(),"services","test.js");
// console.log(filePath);
// console.log(path.basename(filePath));//остання частина шляху
// console.log(path.dirname(filePath));//все окрім останньої частини шляху
// console.log(path.extname(filePath))//віддає рохширення файлу;
// console.log(path.parse(filePath))//формує об'єкт про шлях(детальна інфа);
// console.log(path.normalize("\\\//\\Users\\\///\acer\\\\WebstormProjects\\\\nodejs\\\\services"));
// console.log(path.isAbsolute("./services/test"));
//


////////////////////////////////////////////////////////////////////////
////readLine
////////////////////////////////////////////////////////////////////////

// const readLine=require("node:readline/promises");
//
// const start=async ()=>{
//     const rlInterface=readLine.createInterface({
//         input:process.stdin,
//         output:process.stdout
//     })
//   const name=  await rlInterface.question('What is your name? ');
//     const age=await rlInterface.question('How old are you? ');
//     console.log(`   Hello ${name} -- ${age}`);
//
//     // rlInterface.close();
// process.exit(0)
// }
//
// start()

////////////////////////////////////////////////////////////////////////
////fs
////////////////////////////////////////////////////////////////////////

const afs=require("node:fs/promises");
const fs=require("node:fs");
const readline=require("node:readline/promises");
const path=require("node:path");


// const start= async ()=>{
//     // await fs.mkdir(path.join("storage","files"),{recursive:true});
//     const filePath=path.join("storage","addddd.txt")
//     // await fs.writeFile(filePath,"Hello1\n");
//     // await fs.appendFile(filePath,"Hello2\n");
//     // await fs.readFile(filePath, {encoding:"utf-8"});
//     // await fs.rename(filePath,path.join(process.cwd(),"storage","asd","myFile2.txt"))
//     // await fs.rename(filePath,path.join(path.dirname(filePath),"addddd.txt"));
//     // await fs.copyFile(filePath,path.join(path.dirname(filePath),"MyFile.txt"));
//     // await fs.rm(path.join(process.cwd(),"storage"),{recursive:true});
//     // await fs.unlink('1111.txt');
//     // console.log(await fs.stat("services/test.js"));
//     // const stats =await fs.stat("services/test.js");
//     // console.log(stats.isDirectory());
//
// //    const fileStream= fs.createReadStream(filePath,"utf8");
// // const rl= readline.createInterface({input:fileStream})
// //     try{
// //     for await (const line of rl){
// //         await afs.appendFile("res.txt",`${line} ---------\n`)
// //     }
// //     }finally{
// //     await rl.close();
// //     }
// //   const readStream=  fs.createReadStream("qqq.jpeg");
// //     const writeStream=fs.createWriteStream("123.jpeg");
// //     // readStream.on("data", (chunk)=>{
// //     //     writeStream.write(chunk);
// //     // })
// // readStream.pipe(writeStream);
//
//
//
//
//
// }
//
//
// start()

////////////////////////////////////////////////////////////////////////
// ////os
// ////////////////////////////////////////////////////////////////////////
// const os=require("node:os");
//
// console.log(os.arch());
// console.log(os.cpus());
// console.log(os.totalmem()/1024/1024/1024);
// console.log(os.freemem() / 1024 / 1024 / 1024);
// console.log(os.homedir());
// console.log(os.hostname());
// console.log(os.release());
// console.log(os.tmpdir());
// console.log(os.type());
// console.log(os.uptime());
// console.log(os.userInfo());
// console.log(os.version());
// console.log(os.networkInterfaces());
// console.log(os.platform());

////////////////////////////////////////////////////////////////////////
//////events
//////////////////////////////////////////////////////////////////////////

const emitter=require("node:events");
const em =new emitter.EventEmitter();

em.on("fcall",()=>{
    console.log("fcall");
})
// em.on("scall",(name,age)=>{
//     console.log("scall",name,age);
// });
em.once("scall",(name,age)=>{
    console.log("scall",name,age);
});

em.emit('fcall');

em.emit('scall','Ira',24);
em.emit('scall','Yra',25);
em.emit('scall','Era',26);



