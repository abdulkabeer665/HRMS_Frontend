//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var empID = localStorage.getItem("empID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var menuID = localStorage.getItem("menuID");

//#endregion

//Page load calls
//#region

$(document).ready(function () {
    loadGridAjax();
    InitializeSelect2();
});

//#endregion

//Initialize Select2 and Fill all Dropdowns
//#region

function InitializeSelect2() {
    $("#roleDD").select2({
        dropdownParent: $('#employeeModal'),
        width: '100%',
        placeholder: "Select Role",
        allowClear: true,
    });
    $("#deptDD").select2({
        dropdownParent: $('#employeeModal'),
        width: '100%',
        placeholder: "Select Department",
        allowClear: true,
    });
    $("#designationDD").select2({
        dropdownParent: $('#employeeModal'),
        width: '100%',
        placeholder: "Select Designation",
        allowClear: true,
    });
    $("#rptMgrDD").select2({
        dropdownParent: $('#employeeModal'),
        width: '100%',
        placeholder: "Select Reporting Manager",
        allowClear: true,
    });
    FillDDs();
};

function FillDDs() {
    customAjax($('#backendAPI_URL').val() + "api/Department/GetAllDepartmentsDD", "GET", null, FillDeptDD, errorHandler);
    customAjax($('#backendAPI_URL').val() + "api/Roles/GetAllRolesDD", "GET", null, FillRoleDD, errorHandler);
    customAjax($('#backendAPI_URL').val() + "api/Designation/GetAllDesignationsDD", "GET", null, FillDesignationDD, errorHandler);
    customAjax($('#backendAPI_URL').val() + "api/Employee/GetAllEmployeesDD", "GET", null, FillReportingManagerDD, errorHandler);
};

function FillDeptDD(res) {
    FillDropDown("deptDD", "Select Department", res)
};

function FillDesignationDD(res) {
    FillDropDown("designationDD", "Select Designation", res)
};

function FillRoleDD(res) {
    FillDropDown("roleDD", "Select Role", res)
};

function FillReportingManagerDD(res) {
    FillDropDown("rptMgrDD", "Select Reporting Manager", res)
};

//#endregion

//Data populate in Table
//#region

function loadGridAjax() {
    const obj = {
        leaveType: 1,
        empID: localStorage.getItem("empID")
    }
    customAjax($('#backendAPI_URL').val() + "api/Employee/GetAllEmployees", "GET", obj, FillGridHandler, errorHandler);
};

function FillGridHandler(response) {

    var btnedit_ = 0;
    var btndel_ = 0;
    var btnadd_ = "btnadd";

    Bindbody(response, 'tblEmployees', 1, 1);
};

function Bindbody(json, tablename, edit_rights, delete_rights) {
    var tr;
    
    var baseUrl = $('#backendAPI_URL').val(); // or use Razor
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();

    for (var i = 0; i < json.length; i++) {
        var Edit_R = "";
        var Delete_R = "";
        if (edit_rights == 1) {
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'><i style='font-size: 17px;' class='fa fa-edit' title='Edit' onclick='Edit(" + i + ")'></i></button>";
        }
        if (delete_rights == 1) {
            Delete_R = "<button class='btn btn-danger' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].leaveID + "')></i> </button>";
        }
        tr = $('<tr/>');
        tr.append("<td class='text-center align-middle'><img src=" + baseUrl + json[i].fileName.replaceAll("\\", "/") + " class='profile-img' /></td>");
        tr.append("<td style='display: none;'>" + json[i].leaveID + "</td>");
        tr.append("<td>" + json[i].empID + "</td>");
        tr.append("<td>" + json[i].loginName + "</td>");
        tr.append("<td>" + json[i].empName + "</td>");
        tr.append("<td style='display: none;'>" + json[i].reportingManagerID + "</td>");
        tr.append("<td>" + json[i].reportingManager + "</td>");
        tr.append("<td style='display: none;'>" + json[i].designationID + "</td>");
        tr.append("<td>" + json[i].designation + "</td>");
        tr.append("<td style='display: none;'>" + json[i].roleID + "</td>");
        tr.append("<td>" + json[i].role + "</td>");
        tr.append("<td style='display: none;'>" + json[i].deptID + "</td>");
        tr.append("<td>" + json[i].deptName + "</td>");
        tr.append("<td style='padding-top: 5px !important; text-align: center'>" + Edit_R + " " + Delete_R + "</td>");
        //tr.append("<td style='padding-top: 5px !important; text-align: center'>" + Edit_R + " " + Delete_R + " " + View_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
    {
        "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
        "order": [[4, "asc"]]    // or "desc"
    });
};

//#endregion

//Image selection
//#region

// Open file input when overlay or image clicked
$('.image-overlay, #employeeImage').on('click', function () {
    $('#employeeImageInput').click();
});

// Preview selected image
$('#employeeImageInput').on('change', function (e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        $('#employeeImage').attr('src', e.target.result);
    }
    reader.readAsDataURL(file);

    // Optional: You can also upload the file here via AJAX
});

//#endregion

//Modal Close functions
//#region

$('#employeeModalCls').click(function () {
    $('#employeeModal').modal('hide');
});


$('#btnEmployeeClose').click(function () {
    $('#employeeModal').modal('hide');
});

//#endregion

//Max Length validation
//#region

const maxLength = 250;

$("#reason").on("input paste", function () {

    let text = $(this).val();

    // Prevent typing or pasting beyond 250
    if (text.length > maxLength) {
        text = text.substring(0, maxLength);
        $(this).val(text);
    }

    const count = text.length;
    const counter = $("#charCounter");

    counter.text(`${count} / ${maxLength}`);

    // Color rules
    counter.removeClass("text-muted text-warning text-danger");

    if (count < 180) {
        counter.addClass("text-muted");     // Default
    }
    else if (count >= 180 && count < 240) {
        counter.addClass("text-warning");   // Orange
    }
    else {
        counter.addClass("text-danger");    // Red
    }
});

//#endregion

//Get Employee Info
//#region

function getEmployeeInfo() {
    const employeeInfo = {
        empID: empID
    };
    customAjax($('#backendAPI_URL').val() + "api/Dashboard/GetEmployeeInfoAgainstEmpID", "POST", employeeInfo, responseSuccess, responseError);
};

function responseSuccess(res) {
    $("#empID").text(res[0]["empID"]);
    $("#reportingManger").text(res[0]["reportingManager"]);
    $("#reportingManagerID").val(res[0]["reportingManagerID"]);
    $("#empName").text(res[0]["empName"]);
    $("#dept").text("Finance");
    $("#design").text(res[0]["designation"]);
};

function responseError(res) {

};

//#endregion

//Add button function
//#region

$('#btnEmployeeAdd').click(function () {
    var baseUrl = $('#backendAPI_URL').val();

    var fileName = "Uploads\\Employee\\ProfilePhoto\\user.png"
    $('#employeeImage').attr('src', baseUrl + fileName.replaceAll("\\", "/"));

    $('#txtHidden_ID').val('');
    $('#casualLeaveModalName').text("Add");
    $('#leavetype').text("Casual Leave");
    var today = getCurrentDate();   // call renamed function
    $("#reqDate").text(today);
    $("#fromDate").val("");
    $("#toDate").val("");
    $("#totalDays").text("");
    $("#reason").val("");
    $('#employeeModalName').text("Add");
    $('#btnEmployeeSave').prop('title', 'Save');
});

// Rename the function to avoid conflict
function getCurrentDate() {
    const today = new Date();
    return today.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    }).replace(/ /g, '-');
};

function getCurrentDate2() {
    let now = new Date();
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    let milliseconds = String(now.getMilliseconds()).padStart(3, '0');

    return `${hours}:${minutes}:${seconds}.${milliseconds}`;
}

//#endregion

//To Date change event
//#region

$("#toDate").change(function () {

    var fromDateVal = $("#fromDate").val();
    var toDateVal = $("#toDate").val();

    // Clear total days initially
    $("#totalDays").text("");

    // Validation: From Date must be selected first
    if (!fromDateVal) {
        alert("Please select From Date first.");
        $("#toDate").val("");
        return;
    }

    var fromDate = new Date(fromDateVal);
    var toDate = new Date(toDateVal);
    if (isValidDate(fromDate) && isValidDate(toDate)) {

        if (fromDate > toDate) {
            alert("From Date cannot be greater than To Date.");
            $("#toDate").val("");
            return;
        };
        // Calculate the difference in days (inclusive)
        var timeDiff = toDate.getTime() - fromDate.getTime();
        var totalDays = Math.floor(timeDiff / (1000 * 60 * 60 * 24)) + 1;

        // Show result
        $("#totalDays").text(totalDays);
    };
});
function isValidDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
        return false; // Invalid Date object
    }

    // Set your lower and upper bounds for valid years
    const currentYear = new Date().getFullYear();
    const minYear = 1900; // Minimum valid year (adjust this to your needs)

    // Reject if the date is too far in the past (or too far in the future)
    const year = date.getFullYear();
    if (year < minYear || year > currentYear) {
        //alert("Please enter a date within a reasonable range.");
        return false; // Invalid if year is too early or too far in the future
    };
    return true; // Valid date within acceptable range
};


//#endregion

//Save or Update button function
//#region

$('#btnCasualLeaveSave').click(function () {

    if ($('#fromDate').val() == '') {
        alert("Leave From Date is required.");
        return;
    }
    else if ($('#toDate').val() == '') {
        alert("Leave To Date is required.");
        return;
    }
    else {
        var flag = $('#btnCasualLeaveSave').attr('title');
        //var requestDate = $("#reqDate").text().split('-').reverse().map((v, i) => i === 1 ? ("JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(v) / 3 + 1).toString().padStart(2, '0') : v).join('-') + " 00:00:00.000";
        var requestDate = $("#reqDate").text().split('-').reverse().map((v, i) => i === 1 ? (("JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(v) / 3 + 1).toString().padStart(2, '0')) : v).join('-') + " " + getCurrentDate2();

        const obj = {
            leaveType: 1,
            fromDate: $("#fromDate").val() + " 00:00:00.000",
            toDate: $("#toDate").val() + " 00:00:00.000",
            empID: $('#empID').text(),
            requestDate: requestDate,
            reportingManagerID: $("#reportingManagerID").val(),
            reason: $("#reason").val(),
        }
        if (flag == "Save") {
            obj.leaveID = 0;
            obj.refNo = "";
            customAjax($('#backendAPI_URL').val() + "api/Leaves/InsertCasualLeave", "POST", obj, SaveHandler, errorHandler);
        }
        else {
            obj.leaveID = $("#leaveID").val();
            obj.leaveStatus = 1;
            obj.pendingFrom = "Manager";
            customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateCasualLeave", "POST", obj, SaveHandler, errorHandler);
        }
    }
});

//#endregion

//APIs response Handler
//#region

function SaveHandler(response) {
    var str = response.status;
    if (str.includes("401")) {
        swal({
            title: "Leave Application Error",
            content: {
                element: "div",
                attributes: {
                    innerHTML: response.message,
                    style: "text-align:center; font-size:15px;"
                }
            },
            icon: "error",
            button: "OK",
        }).then((exist) => {
            if (exist) {
                //loadGridAjax();
            }
        })
    }
    else {
        swal({
            title: "Leave Application Success",
            text: response.message + "...",
            icon: "success",
            button: "OK",
        }).then((Save) => {
            if (Save) {
                $('#casualLeaveModal').modal('hide');
                loadGridAjax();
            }
        })
    }
};

function errorHandler(xhr, status, error) {
    if (xhr.status == 409) {
        alert(xhr.responseJSON.message);
    }
}

//#endregion

//Edit button function
//#region

function Edit(rowID) {
    var table = $('#tblCasualLeaves').DataTable();
    var data = table.row(rowID).data();
    $('#leaveID').val(data[0]);
    $('#fromDate').val(formatDate(data[2]));
    $('#toDate').val(formatDate(data[3]));
    $('#reason').val(data[4]);
    let fromDate = new Date(data[2]);
    let toDate = new Date(data[3]);
    let dateDiff = Math.floor((toDate - fromDate) / (1000 * 60 * 60 * 24)) + 1;
    $("#totalDays").text(dateDiff);
    $("#reqDate").text(data[7]);
    $('#leavetype').text("Casual Leave");
    $('#btnCasualLeaveSave').prop('title', 'Update');
    $('#casualLeaveModalName').text("Update");
    $('#casualLeaveModal').modal('show');

};

//#endregion

//Format Date for fromDate and toDate fields
//#region

function formatDate(date) {
    let d = new Date(date);
    let month = '' + (d.getMonth() + 1); // months are 0-based
    let day = '' + d.getDate();
    let year = d.getFullYear();
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    return [year, month, day].join('-');
}

//#endregion

//View button function
//#region

function View(ID, leaveType, requestorEmpID) {
    localStorage.setItem('requestorEmpID', requestorEmpID);
    window.location.href =
        $("#frontendAPI_URL").val() + "Leave/ViewLeaveDetails?id=" + encodeURIComponent(ID) + "&leaveType=" + encodeURIComponent(leaveType);
};

//#endregion