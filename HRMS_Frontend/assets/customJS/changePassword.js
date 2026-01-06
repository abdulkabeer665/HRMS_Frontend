//Declaration
//#region

var loginName = localStorage.getItem("loginName");
var jwtToken = localStorage.getItem("jwtToken");
var refreshToken = localStorage.getItem("refreshToken");

//#endregion

//Document Ready
//#region

$(document).ready(function () {

    $("#confirmPass").on("input", function () { // Use input event for real-time validation
        var newPass = $("#newPass").val();
        var confirmPass = $("#confirmPass").val();

        if (newPass === confirmPass) {
            $("#checkPasswordText").text("Password matched").css("color", "green");
        } else {
            $("#checkPasswordText").text("Password not matched").css("color", "red");
        }
    });

    $("#newPass").on("input", function () { // Use input event for real-time validation

        if ($("#confirmPass").val() != "") {

            var newPass = $("#newPass").val();
            var confirmPass = $("#confirmPass").val();

            if (newPass === confirmPass) {
                $("#checkPasswordText").text("Password matched").css("color", "green");
            } else {
                $("#checkPasswordText").text("Password not matched").css("color", "red");
            }
        }
        else {
            $("#checkPasswordText").text("");
        }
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

        customAjax($("#backendAPI_URL").val() + "api/Users/ChangePassword", "POST", changePassObj, successHandler, errorHandler);

        function successHandler(response) {
            alert(response.message);
            $("#currPass").val('');
            $("#newPass").val('');
            $("#confirmPass").val('');
            $("#checkPasswordText").text('');
        }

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