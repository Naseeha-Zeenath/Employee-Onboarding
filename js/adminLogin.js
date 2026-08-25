const admin = {
    username: "admin",
    password: "admin123"
}

function loginBtnOnAction() {

    let inputUsername = document.getElementById("txtusername").value;
    let inputPassword = document.getElementById("txtpassword").value;

    if (inputUsername === admin.username && inputPassword === admin.password) {
        Swal.fire({
            title: "Login successful!",
            icon: "success",
            draggable: true
        });

        localStorage.setItem("isLoggedIn", "true")
    } else {

        Swal.fire({
           title: "Invalid username or password",
            icon: "error",
            draggable: true
        });
    }
}