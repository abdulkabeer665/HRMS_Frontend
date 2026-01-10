//Declarations
//#region

var jwtToken = localStorage.getItem("jwtToken");
var jwtTokenExpiry = localStorage.getItem("jwtTokenExpiry");
var refreshToken = localStorage.getItem("refreshToken");
var loginName = localStorage.getItem("loginName");
var userName = localStorage.getItem("userName");
var badgeCountArray = [];
let pendingLeavesCount = 0;

//#endregion

//Document Load Function
//#region

$(document).ready(function pageLoad() {
    
    //Employee Info
    //#region

    const empIDObj = {
        empID: localStorage.getItem("empID")
    };

    customAjax($("#backendAPI_URL").val() + "api/Dashboard/GetEmployeeInfoAgainstEmpID", "POST", empIDObj, empInfoSuccessHandler, empInfoErrorHandling);

    function empInfoSuccessHandler(response) {
        $("#empID").text(response[0]["empID"]);
        $("#empName").text(response[0]["empName"]);
        $("#design").text(response[0]["designation"]);
        $("#deptName").text(response[0]["department"]);
        $("#reptMgr").text(response[0]["reportingManager"]);
        $("#roleName").text(response[0]["role"]);     
        $("#employeeImage").attr('src', $("#backendAPI_URL").val() + response[0].fileName.replaceAll("\\", "/"));
    };

    function empInfoErrorHandling(response) {
        if (xhr.status === 401) {
            alert("Invalid username or password.");
        } else {
            alert("Transaction failed: " + (xhr.responseJSON?.message || error));
        }
    };

    //#endregion

});

//#endregion

//Image selection
//#region

// Open file input when overlay or image clicked
$('.image-overlay, #employeeImage').on('click', function () {
    $('#employeeImageInput').click();
});

$('#employeeImageInput').on('change', function (e) {
    
    const input = this;
    const file = input.files[0];
    if (!file) return;

    const allowedExtensions = ['png', 'jpeg', 'jpg'];
    const allowedMimeTypes = ['image/png', 'image/jpeg'];
    const maxSizeMB = 2;

    const fileExtension = file.name.split('.').pop().toLowerCase();

    // Extension validation
    if (!allowedExtensions.includes(fileExtension)) {
        swal({
            title: "File Upload Error",
            text: "Invalid File! Only PNG, JPG, or JPEG files are allowed.",
            icon: "error",
            button: "Ok"
        });
        input.value = '';
        return;
    }

    // MIME type validation
    if (!allowedMimeTypes.includes(file.type)) {
        swal({
            title: "File Upload Error",
            text: "Invalid File! Invalid image format detected.",
            icon: "error",
            button: "Ok"
        });
        input.value = '';
        return;
    }

    // File size validation
    if (file.size > maxSizeMB * 1024 * 1024) {
        swal({
            title: 'File Too Large',
            text: `Image must be under ${maxSizeMB}MB.`,
            icon: "error",
            button: "Ok"
        });
        input.value = '';
        return;
    }

    // Preview image
    const reader = new FileReader();
    reader.onload = function (e) {
        $('#employeeImage').attr('src', e.target.result);
    };
    reader.readAsDataURL(file);

    // Optional: upload via AJAX here
});

//#endregion

//Profile Update button
//#region

$("#btnUpdateInfoSave").click(function () {

    const fileInput = document.getElementById('employeeImageInput');
    const file = fileInput.files[0];

    if (!file) {
        swal({
            title: "File Upload Error",
            text: "ABCD",
            button: "OK",
            icon: "error"
        });
        return;
    }
    else {
        const formData = new FormData();
        formData.append('EmployeePhoto', file);
        formData.append('EmpID', localStorage.getItem('empID'));
        customAjax($('#backendAPI_URL').val() + "api/Employee/UpdateInfo", "POST", formData, SaveHandler, errorHandler);
    };    
});

//#endregion

//APIs response Handler
//#region

function SaveHandler(response) {
    debugger
    var str = response.msg.status;
    if (str.includes("401")) {
        swal({
            title: "Profile Update Error",
            content: {
                element: "div",
                attributes: {
                    innerHTML: response.msg.message,
                    style: "text-align:center; font-size:15px;"
                }
            },
            icon: "error",
            button: "OK",
        });
    }
    else {
        swal({
            title: "Profile Update Success",
            content: {
                element: "div",
                attributes: {
                    innerHTML: response.msg.message,
                    style: "text-align:center; font-size:15px;"
                }
            },
            icon: "success",
            button: "OK",
        }).then((exist) => {
            if (exist) {
                const baseUrl = $("#backendAPI_URL").val();
                const imagePath = response.employeePhoto.replace(/\\/g, "/");
                const finalUrl = baseUrl + imagePath + "?v=" + new Date().getTime();
                localStorage.setItem('employeePhoto', finalUrl);
                $("#navbarImg").attr('src', finalUrl);
                $("#navbarDDImg").attr('src', finalUrl);
            }
        });
    }
};

function errorHandler(xhr, status, error) {
    if (xhr.status == 409) {
        alert(xhr.responseJSON.message);
    }
}

//#endregion