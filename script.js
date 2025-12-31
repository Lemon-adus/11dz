const bankAccount={
    ownerName: 'Ajax',
    accountNumber: 18456,
    balance: 1000,
}



function deposit(amount){
    bankAccount.balance += amount
    confirm("Було додано "+amount+' гривень.')
}

function withdraw(amount){
    bankAccount.balance -=amount
    confirm("Було знято "+amount+' гривень.')
}
deposit(500)
withdraw(200)
console.log(bankAccount)
confirm('На банківському акаунті '+bankAccount.balance+' гривень')

console.log("-----------------------------")

const weather={
    temperature: prompt('Введіть температуру.'),
    humidity: 50,
    windSpeed:3,
}
if(weather.temperature<0){
    console.log('Tемпература нижче 0 градусів Цельсія')
} if(weather.temperature>0){
    console.log('Tемпература вижче 0 градусів Цельсія')
}if(weather.temperature==0){
    console.log('Tемпература 0 градусів Цельсія')
}

console.log("-----------------------------")

const user={
    name: 'Ajax',
    email: 'ajax@gmail.com',
    password: 3112025,
}
const login=prompt('Введіть емейл')
const password=+prompt('Введіть пароль')
if(login==user.email && password==user.password){
    console.log('Доступ надано')
}else{
    console.log('Неправельний пароль або емейл')
}

console.log("-----------------------------")

const movie={
    title: 'Avatar',
    director: 'Oleksa',
    year:1659,
    rating:9,
}

if(movie.rating>=8){
    console.log(true)
} else{
    console.log(false)
}