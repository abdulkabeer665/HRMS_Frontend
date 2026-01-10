//Declaration
//#region

var loginName = localStorage.getItem("loginName");
var jwtToken = localStorage.getItem("jwtToken");
var refreshToken = localStorage.getItem("refreshToken");
var userName = localStorage.getItem("userName");

//#endregion

//Document Ready
//#region

$(document).ready(function () {

    $("#confirmPass").on("input", function () { // Use input event for real-time validation
        if ($("#confirmPass").val() != "") {
            var newPass = $("#newPass").val();
            var confirmPass = $("#confirmPass").val();

            if (newPass === confirmPass) {
                $("#confirmError").removeClass("d-none");
                $("#confirmError").text("Password matched").css("color", "green");
            } else {
                $("#confirmError").removeClass("d-none");
                $("#confirmError").text("Password not matched").css("color", "red");
            }
        }
        else {
            $("#confirmError").text("");
        }
    });

    $("#newPass").on("input", function () { // Use input event for real-time validation
        
        if ($("#confirmPass").val() != "") {

            var newPass = $("#newPass").val();
            var confirmPass = $("#confirmPass").val();

            if (newPass === confirmPass) {
                $("#confirmError").removeClass("d-none");
                $("#confirmError").text("Password matched").css("color", "green");
            } else {
                $("#confirmError").removeClass("d-none");
                $("#confirmError").text("Password not matched").css("color", "red");
            }
        }
        else {
            $("#confirmError").text("");
        }
    });
});

//#endregion

//Show Password validation on click
//#region

document.addEventListener("DOMContentLoaded", function () {
    const popoverTriggerList = [].slice.call(
        document.querySelectorAll('[data-bs-toggle="popover"]')
    );

    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl, {
            trigger: 'click',
            placement: 'right'
        });
    });
});

//#endregion

//Change Password Button Pressed
//#region

$("#btnChangePass").click(function () {

    var currPass = $("#currPass").val();
    var newPass = $("#newPass").val();
    var confirmPass = $("#confirmPass").val();

    if (currPass == "") {
        alert("Please provide Current Password.");
        return;
    }

    else if (newPass == "") {
        alert("Please provide New Password.");
        return;
    }

    else if (confirmPass == "") {
        alert("Please provide Confirm Password.");
        return;
    }
    else if (newPass != confirmPass) {
        alert("Confirm Password not matched");
        return;
    }
    else {
        const changePassObj = {
            loginName: loginName,
            oldPassword: currPass,
            newPassword: newPass,
            transactionUser: loginName
        }

        customAjax($("#backendAPI_URL").val() + "api/Employee/ChangePassword", "POST", changePassObj, successHandler, errorHandler);

        function successHandler(response) {
            
            if (response.status == "200") {
                swal({
                    title: "Change Password Success",
                    text: response.message,
                    button: "Ok",
                    icon: "success"
                });
                $("#currPass").val('');
                $("#newPass").val('');
                $("#confirmPass").val('');
                $("#confirmError").text('');
            }
            else {
                swal({
                    title: "Change Password Error",
                    text: response.message,
                    button: "Ok",
                    icon: "error"
                });
                $("#currPass").val('');
                $("#newPass").val('');
                $("#confirmPass").val('');
                $("#confirmError").text('');
            };
        };

        function errorHandler(xhr, status, error) {

            if (xhr.status === 401) {
                alert("Invalid username or password.");
            } else {
                alert("Transaction failed: " + (xhr.responseJSON?.message || error));
            }
        }

    }
});

//#endregion

//Logout
//#region

$("#btnLogOutChangePass").click(function logOutFn() {
    localStorage.clear();
    window.location.href = $("#frontendAPI_URL").val()  + "Authenticate/Login";
});

//#endregion

//Password eye option to show or hide password
//#region

document.addEventListener("click", function (e) {
    const toggle = e.target.closest(".toggle-password");
    if (!toggle) return;

    const input = document.getElementById(toggle.dataset.target);
    const icon = toggle.querySelector("i");

    if (input.type === "password") {
        input.type = "text";
        icon.classList.remove("mdi-eye-off-outline");
        icon.classList.add("mdi-eye-outline");
    } else {
        input.type = "password";
        icon.classList.remove("mdi-eye-outline");
        icon.classList.add("mdi-eye-off-outline");
    }
});

//#endregion