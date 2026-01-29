 let user={
    fullname:"aman",
    address:{
      city:"gurugram",
      state:"haryana",
    },
    phoneno:"9567890098",
    favcolor:["white","blue" ,"black"],
    demo:function(){
      return "demo function";
    }
   }
 console.log(user.fullname,user.phoneno,user.favcolor[1],
    user.demo(), user.address.city
 );
   
 










 // we can't add a new key and value pair also can't change or update existing values
 Object.freeze(car)