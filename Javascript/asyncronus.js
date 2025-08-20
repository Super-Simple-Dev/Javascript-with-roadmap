// Asyncronus Programming  
//Callbacks , Promises , Aync and Await


//callbacks
// const datas=[
// {
//     Name:"Ali",
//     Profession:"Software Engineer"
// },
// {
//     Name:"Akbar",
//     Profession:"Software Engineer"
// }
// ];


// function getDatas(){
//     setTimeout(() => {
//         let output="";
//         datas.forEach((data)=>
//             {
//                 output+=`<li>${data.Name}  ${data.Profession}</li>`
//             }
//     )
//     document.body.innerHTML=output;
//     }, 1000);
// }


// function createDatas(newdata,callback)
// {
//     setTimeout(() => {
//         datas.push(newdata);
//         callback();
//     }, 1000);
// }

// createDatas({Name:"Aslam",Profession:"Software Engineer"},getDatas)



//promises

// const datas=[
// {
//     Name:"Ali",
//     Profession:"Software Engineer"
// },
// {
//     Name:"Akbar",
//     Profession:"Software Engineer"
// }
// ];


// function getDatas(){
    
//         let output="";
//         datas.forEach((data)=>
//             {
//                 output+=`<li>${data.Name}  ${data.Profession}</li>`
//             }
//     )
//     document.body.innerHTML=output;
    
// }


// function createDatas(newdata)
// {   
//     return new Promise((resolve,reject)=>{
//         datas.push(newdata);
//         let Error=false;
//         if(!Error)
//         {
//             resolve("ok");
//         }
//         else{
//             reject("Bht Bara Masla Nai Bhai")
//         }
//     })
    
// }
// createDatas({Name:"Aslam",Profession:"Software Engineer"}).then(getDatas).catch(err=>console.log(err))


//async AWait
const datas=[
{
    Name:"Ali",
    Profession:"Software Engineer"
},
{
    Name:"Akbar",
    Profession:"Software Engineer"
}
];


function getDatas(){
    
        let output="";
        datas.forEach((data)=>
            {
                output+=`<li>${data.Name}  ${data.Profession}</li>`
            }
    )
    document.body.innerHTML=output;
    
}


function createDatas(newdata)
{   
    return new Promise((resolve,reject)=>{
        datas.push(newdata);
        let Error=false;
        if(!Error)
        {
            resolve("ok");
        }
        else{
            reject("Bht Bara Masla Nai Bhai")
        }
    })
    
}
async function start() {
    await createDatas({Name:"Aslam",Profession:"Software Engineer"});
    getDatas();
}
start()



document.getElementById("myBtn").addEventListener("click", function (e) {
  console.log(e.target.textContent);
});



