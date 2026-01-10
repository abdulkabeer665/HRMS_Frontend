//Document Ready
//#region

$(document).ready(function pageLoad() {
    //alert("Hello Login Page.")
    $("#email").focus();
    localStorage.clear();
});

//#endregion

//Check Login
//#region

$("#btnLogin").on("click", function loginFn(e) {
    
    e.preventDefault();
    const $btn = $(this);
    $(this).prop('disabled', true);
    
    // Show spinner
    $('#loginLoader').show();
    $('#btnLoginText').text('Logging in...');
    const email = $("#email").val().trim();
    const pass = $("#pass").val().trim();
    //const email = 'akabeer';
    //const pass = 'Motoxt@1080';
    
    if (!email) {
        alert("Please provide email or username.");
        resetButton(); // ✅ works
        return;
    };

    if (!pass) {
        alert("Please provide password.");
        resetButton(); // ✅ works
        return;
    };

    const obj = {
        loginName: email,
        password: pass
    };

    customAjax($("#backendAPI_URL").val() + "api/Authenticate/Login", "POST", obj,
        function (res) {
            localStorage.setItem("jwtToken", res.token);
            localStorage.setItem("refreshToken", res.refreshTokenNew);
            localStorage.setItem("jwtTokenExpiry", res.validTill);
            localStorage.setItem("loginName", res.loginName);
            localStorage.setItem("empID", res.empID);
            localStorage.setItem("userName", res.userName);
            localStorage.setItem("roleID", res.roleID);
            localStorage.setItem("role", res.role);
            localStorage.setItem("designation", res.designation);
            localStorage.setItem("department", res.department);
            window.location.href = $("#frontendAPI_URL").val() + "Home/Index";
        },
        function (xhr) {
            alert("Login failed: " + (xhr.responseJSON?.message || xhr.statusText));
            resetButton(); // ✅ works
        }
    );
    function resetButton() {
        $btn.prop('disabled', false);
        $('#loginLoader').hide();
        $('#btnLoginText').text('Login');
    };
});

//#endregion