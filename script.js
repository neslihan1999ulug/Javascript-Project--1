let fullName = prompt("Enter your full name: ");
let myName = document.querySelector("#myName");
myName.innerHTML = `${myName.innerHTML, fullName}`


function Time() {
    let actualTime = document.getElementById("myClock")
    let fullTime = new Date();
    let days = fullTime.toLocaleDateString("tr-TR", { weekday: 'long' })
    let hours = fullTime.getHours();
    let minutes = fullTime.getMinutes();
    let seconds = fullTime.getSeconds();

    hours = (hours < 10) ? "0" + hours : hours;
    minutes = (minutes < 10) ? "0" + minutes : minutes;
    seconds = (seconds < 10) ? "0" + seconds : seconds;

    let screenTime = hours + ":" + minutes + ":" + seconds +  "<br>" + days;

    actualTime.innerHTML = screenTime;
}
setInterval(Time, 1000)

Time();