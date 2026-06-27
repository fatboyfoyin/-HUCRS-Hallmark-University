// ===================================
// HUCRMS LOGIN SYSTEM
// ===================================

const users = [

    {
        username: "student",
        password: "1234",
        role: "student"
    },

    {
        username: "cso",
        password: "1234",
        role: "cso"
    },

    {
        username: "warden",
        password: "1234",
        role: "warden"
    },

    {
        username: "dean",
        password: "1234",
        role: "dean"
    }

];


// ============================
// STUDENT LOGIN
// ============================

function loginStudent(){

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value.trim();

    const user = users.find(

        u =>

        u.username === username &&

        u.password === password &&

        u.role === "student"

    );

    if(!user){

        alert("Invalid Student Login");

        return;

    }

    localStorage.setItem("loggedUser",JSON.stringify(user));

    window.location.href="student-dashboard.html";

}


// ============================
// OFFICIALS LOGIN
// ============================

function loginOfficial(){

    const role = document.getElementById("role").value;

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value.trim();

    const user = users.find(

        u =>

        u.username === username &&

        u.password === password &&

        u.role === role

    );

    if(!user){

        alert("Invalid Login Details");

        return;

    }

    localStorage.setItem("loggedUser",JSON.stringify(user));

    switch(role){

        case "cso":

            window.location.href="cso-dashboard.html";

        break;

        case "warden":

            window.location.href="warden-dashboard.html";

        break;

        case "dean":

            window.location.href="dean-dashboard.html";

        break;

    }

}