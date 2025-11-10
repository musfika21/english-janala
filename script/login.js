function login(){
    let username = document.getElementById('myName').value.trim();
    let pass = document.getElementById('pin').value;

    if(username === "" && pass === ""){
        alert("Please Tell Us Your Name");
    }
    else if(username === ""){
        alert("Please Enter Your Name");
    }
    else if(pass ===""){
        alert("Wrong Password.Contact admin to get your Login Code")
    }
    else if(pass !== "123456"){
        alert("Wrong Password.Contact admin to get your Login Code");
    }
    else if(pass === "123456"){
        Swal.fire({
            title: "Login Successful!",
            icon: "success",
            draggable: true
          });
        document.getElementById("myBanner").classList.add("hidden");
        document.getElementById("navbar").classList.remove("hidden");
        document.getElementById("main-container").classList.remove("hidden");
    }
}
