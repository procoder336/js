// function abcd(a,b){
// console.log(a+b);
// }
// abcd(1,2)
// abcd(1,2)


// function abcd(a,b){
// console.log(a+b);
// }
// let global = 0;
// function impure(a){
//   global++;
//   console.log(a+global);
// }
// impure(2);
// impure(2);
// impure(2);
// impure(2);


// function abcd({name,age}){
// console.log(name,age);
// }
// abcd({name: 'harsh,age:24'});


// let obj ={
//   name: 'harsh',
//   fnc: function(){
// console.log(this);
//   },
//   fnc2: ()=>{
//     console.log(this);
//   },
// };
// obj.fnc();
// obj.fnc2();

// let obj={
//   name: 'harsh',
//   fnc: function(){
//     function fnc2=()
// console.log(this);
//   };
//   fnc2 (this);
// },
// obj(fnc);

// let arr = [1,2,3,4,5,89];
// let newarr = arr.map(function(val){
//   return val*val;
// });
// console.log(newarr);

// let arr = [5,4,65,54,9,6,3];
// let newar=arr.filter(function(val){
//   return val%2  !==0;
// });

// let salary = [1000,2000,3000];
// let ans =salary.reduce(function(acc, val){
//   return acc+val;
// }, 0)


// let names = ['noor','monu','sonu','gonu','rol'];

// let ans = names.every(function(val){
//   return val.length>3;
//   return val.length<6;
// });

// let user={
//   name: 'harish',
//   age: '56',
//   email: 'ddds@ghg.f',
// };
// Object.freeze(user);
// user.name='raghaw';

// let obj ={
//   user: {
//     name: 'harish',
//     address:{
//       city:'bhopal',
//     },
//   },
// };

// let {city} = obj.user.address;