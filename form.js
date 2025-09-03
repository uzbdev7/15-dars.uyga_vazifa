let users = [
  {firstname: "Azizbek", secondname: "Aliyev", email:"aziz@gmail.com", login:"aziz123", password:"aziz123456"},
  {firstname: "Ali", secondname: "Abdullayev", email:"ali@gmail.com", login:"ali12", password:"11111111"},
  {firstname: "Nodir", secondname: "Isoqov", email:"nodir@gmail.com", login:"nodir", password:"7777777"},
  {firstname: "Axrorbek", secondname: "Mengilov", email:"axrorbek@gmail.com", login:"axrorbek7", password:"uzbdev7"},
];

const firstname = document.getElementById("ism");
const secondname = document.getElementById("familiya");
const email = document.getElementById("email");
const login = document.getElementById("login");
const password = document.getElementById("password");
const password2 = document.getElementById("password2")
const checkData = document.getElementById("checkdata");
const register = document.getElementById("registration");

if(checkData){
  checkData.addEventListener("submit", (e) => {
    e.preventDefault();
    let data = {
  email : email.value,
  login : login.value,
  password : password.value
}
    let count = 0;
    users.forEach(obj =>{
      if (obj.email === data.email &&
  obj.login === data.login &&
  obj.password === data.password)       
      {
        alert("Siz tizimga kirdingiz!");
        count++;
      }
    })
    if(!count){
      alert("Siz tizimda mavjud emassiz yoki parol noto'g'ri!");
    }
})

}
if(register){
  register.addEventListener("submit", (e)=>{
  e.preventDefault()
      let data1 = {
  firstname : firstname.value,
  secondname: secondname.value,
  email : email.value,
  login : login.value,
  password : password.value
}
if(password.value == password2.value){
  users.push(data1)
  alert("Siz tizimdan muvaffaqqiyatli ro'yxatdan o'tdingiz!")
}else{
  alert("parolni qayta to'gri kiriting")
}
  
})
}
