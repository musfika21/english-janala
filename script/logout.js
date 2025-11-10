function logOut(){
    document.getElementById("logout-btn").addEventListener("click",function(){
        Swal.fire({
            title: "Logout Successful!",
            icon: "success",
            draggable: true
          });
    })
        document.getElementById("myBanner").classList.add("hidden");
        document.getElementById("navbar").classList.remove("hidden");
        document.getElementById("main-container").classList.remove("hidden");
}