//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var empID = localStorage.getItem("empID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var currentFromDate = "";
var currentToDate = "";
var fileName = "";

//#endregion

//Page load calls
//#region

$(document).ready(function () {
    
    loadGridAjax();
    getEmployeeInfo();
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');
    $("#fileNameDisplay").text("");

});

//#endregion

//Modal Close functions
//#region

$('#sickLeaveModalCls').click(function () {
    $('#sickLeaveModal').modal('hide');
});


$('#btnSickLeaveClose').click(function () {
    $('#sickLeaveModal').modal('hide');
});

//#endregion

//Max Length validation
//#region

const maxLength = 250;

$("#reasonSick").on("input paste", function () {

    let text = $(this).val();

    // Prevent typing or pasting beyond 250
    if (text.length > maxLength) {
        text = text.substring(0, maxLength);
        $(this).val(text);
    }

    const count = text.length;
    const counter = $("#charCounterSick");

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

//Data populate in Table
//#region

function loadGridAjax() {
    const obj = {
        leaveType: 2,
        empID: localStorage.getItem("empID")
    }
    customAjax($('#backendAPI_URL').val() + "api/Leaves/GetLeaveAvailedAgainstLeaveType", "POST", obj, FillGridHandler, errorHandler);
};

function FillGridHandler(response) {

    var btnedit_ = 0;
    var btndel_ = 0;
    var btnadd_ = "btnadd";

    //getMenuOptions(roleGUID, menuID, yourToken, function (rights) {

    //    // Bind the body after getMenuOptions completes successfully
    //    Bindbody(response, 'tblInventory', rights["Edit"], rights["Delete"], rights["Post"]);

    //    // Handle btnadd_ based on hasRight and btnadd_ status
    //    if (btnadd_ == "btnadd" && rights["Add"] == 1) {

    //        //$('#' + btnadd_).prop('disabled', false);
    //        $('#' + btnadd_).css('display', 'block');
    //    }
    //});

    Bindbody(response, 'tblSickLeaves', 1, 1);
};

function Bindbody(json, tablename, edit_rights, delete_rights) {
    var tr;

    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        var Edit_R = "";
        var Delete_R = "";
        var View_R = "";
        if (edit_rights == 1 && (json[i]["leaveStatus"] != "Closed" && json[i]["pendingFrom"] == "Manager")) {
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'><i style='font-size: 17px;' class='fa fa-edit' title='Edit' onclick='Edit(" + i + ")'></i></button>";
        }
        if (delete_rights == 1 && (json[i]["leaveStatus"] != "Closed" && json[i]["pendingFrom"] == "Manager")) {
            Delete_R = "<button class='btn btn-danger' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].leaveID + "')></i> </button>";
        }
        if (delete_rights == 1 && (json[i]["pendingFrom"] != "Manager")) {
            View_R = "<button class='btn btn-success' style='width: 35px;'> \
                <i style='font-size: 17px;' class='fa fa-eye' title='View' \
                onclick=\"View('" + json[i].encryptedRefNo + "', '" + json[i].leaveType + "', '" + json[i].empID + "')\"></i> \
                </button>";
        }
        tr = $('<tr/>');
        tr.append("<td style='display: none;'>" + json[i].leaveID + "</td>");
        tr.append("<td>" + json[i].refNo + "</td>");
        tr.append("<td>" + json[i].leaveFromDate + "</td>");
        tr.append("<td>" + json[i].leaveToDate + "</td>");
        tr.append("<td>" + json[i].reason + "</td>");
        tr.append("<td>" + json[i].leaveStatus + "</td>");
        tr.append("<td>" + json[i].pendingFrom + "</td>");
        tr.append("<td>" + json[i].requestDate + "</td>");
        tr.append("<td style='display: none;'>" + json[i].fileName + "</td>");
        tr.append("<td style='padding-top: 5px !important; text-align: center'>" + Edit_R + " " + View_R + "</td>");
        //tr.append("<td style='padding-top: 5px !important; text-align: center'>" + Edit_R + " " + Delete_R + " " + View_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
        {
            "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
            "order": [[7, "asc"]]    // or "desc"
        });
};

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
    $("#empIDSick").text(res[0]["empID"]);
    $("#reportingMangerSick").text(res[0]["reportingManager"]);
    $("#reportingManagerIDSick").val(res[0]["reportingManagerID"]);
    $("#empNameSick").text(res[0]["empName"]);
    $("#deptSick").text(res[0]["department"]);
    $("#designSick").text(res[0]["designation"]);
};

function responseError(res) {

};

//#endregion

//Add button function
//#region

$('#btnSickLeaveAdd').click(function () {
    $('#txtHidden_ID').val('');
    $('#sickLeaveModalName').text("Add");
    $('#leavetypeSick').text("Sick Leave");
    var today = getCurrentDate();   // call renamed function
    $("#reqDateSick").text(today);
    $("#fromDateSick").val("");
    $("#toDateSick").val("");
    $("#totalDaysSick").text("");
    $("#reasonSick").val("");
    $("#fileNameDisplay").text("");
    $("#deleteFileIcon").css('display', 'none');
    $("#sickFile").val("")
    //$('#modalName').text("Add");
    $('#btnSickLeaveSave').prop('title', 'Save');
    $('#sickLeaveModal').modal('show'); // correct modal ID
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

$("#toDateSick").change(function () {

    var fromDateVal = $("#fromDateSick").val();
    var toDateVal = $("#toDateSick").val();

    // Clear total days initially
    $("#totalDaysSick").text("");

    // Validation: From Date must be selected first
    if (!fromDateVal) {
        alert("Please select From Date first.");
        $("#toDateSick").val("");
        return;
    }

    var fromDate = new Date(fromDateVal);
    var toDate = new Date(toDateVal);
    if (isValidDate(fromDate) && isValidDate(toDate)) {

        if (fromDate > toDate) {
            alert("From Date cannot be greater than To Date.");
            $("#toDateSick").val("");
            return;
        };
        // Calculate the difference in days (inclusive)
        var timeDiff = toDate.getTime() - fromDate.getTime();
        var totalDays = Math.floor(timeDiff / (1000 * 60 * 60 * 24)) + 1;

        // Show result
        $("#totalDaysSick").text(totalDays);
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

//File Select function
//#region

$("#sickFile").change(function () {    
    if ($("#fileNameDisplay").text().length > 0) {
        alert("File already selected. Remove the file first and re-upload new one.");
        $("#sickFile").val("");
        return;
    }
    const fileInput = document.getElementById("sickFile");
    if (fileInput.files.length === 0) return; // No file selected

    const file = fileInput.files[0];

    // Allowed extensions
    const allowedExtensions = ["pdf", "doc", "docx", "txt"];
    const fileExtension = file.name.split(".").pop().toLowerCase();

    // Optional: Allowed MIME types
    const allowedTypes = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"];

    // Check extension
    if (!allowedExtensions.includes(fileExtension) || !allowedTypes.includes(file.type)) {
        alert("Invalid file type! Only PDF, Word, or TXT files are allowed.");
        fileInput.value = ""; // Clear the invalid file
    }
});

//#endregion

//Save or Update button function
//#region

$('#btnSickLeaveSave').click(function () {
    
    if ($('#fromDateSick').val() == '') {
        alert("Leave From Date is required.");
        return;
    }
    else if ($('#toDateSick').val() == '') {
        alert("Leave To Date is required.");
        return;
    }
    else {
        var flag = $('#btnSickLeaveSave').attr('title');
        var requestDate = $("#reqDateSick").text().split('-').reverse().map((v, i) => i === 1 ? (("JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(v) / 3 + 1).toString().padStart(2, '0')) : v).join('-') + " " + getCurrentDate2();

        const formData = new FormData();
        formData.append("LeaveType", 2);
        if (currentFromDate != $("#fromDateSick").val()) {
            formData.append("FromDate", $("#fromDateSick").val() + " 00:00:00.000");
        }
        else {
            formData.append("FromDate", "");
        }
        if (currentToDate != $("#toDateSick").val()) {
            formData.append("ToDate", $("#toDateSick").val() + " 00:00:00.000");
        }
        else {
            formData.append("ToDate", "");
        }
        
        formData.append("EmpID", $('#empIDSick').text());
        formData.append("RequestDate", requestDate);
        formData.append("ReportingManagerID", $("#reportingManagerIDSick").val());
        const reasonVal = $("#reasonSick").val() || "";
        formData.append("Reason", reasonVal);
        formData.append("Reason", $("#reasonSick").val());

        // Append file (IMPORTANT)
        const fileInput = document.getElementById("sickFile");
        if (fileInput.files.length > 0) {
            formData.append("myFile", fileInput.files[0]);
        }

        if (flag == "Save") {
            formData.append("LeaveID", 0);
            formData.append("RefNo", "");
            customAjax($('#backendAPI_URL').val() + "api/Leaves/InsertSickLeave", "POST", formData, SaveHandler, errorHandler);
        }
        else {
            formData.append("LeaveID", $("#leaveIDSick").val());
            formData.append("LeaveStatus", 1);
            formData.append("PendingFrom", "Manager");
            formData.append("RefNo", $("#refNoSick").val());
            customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateSickLeave", "POST", formData, SaveHandler, errorHandler);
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
                if (!response.message.includes("deleted")) {
                    $('#sickLeaveModal').modal('hide');
                    loadGridAjax();
                }
                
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
    
    var table = $('#tblSickLeaves').DataTable();
    var data = table.row(rowID).data();
    $('#leaveIDSick').val(data[0]);
    $('#refNoSick').val(data[1]);
    $('#fromDateSick').val(formatDate(data[2]));
    currentFromDate = formatDate(data[2]);
    $('#toDateSick').val(formatDate(data[3]));
    currentToDate = formatDate(data[3]);
    $('#reasonSick').val(data[4]);
    let fromDate = new Date(data[2]);
    let toDate = new Date(data[3]);
    let dateDiff = Math.floor((toDate - fromDate) / (1000 * 60 * 60 * 24)) + 1;
    $("#totalDaysSick").text(dateDiff);
    $("#reqDateSick").text(data[7]);
    fileName = data[8];
    var parts = data[8].split("_");
    parts.shift();
    let newFileName = parts.join("_");
    if (data[8] != "" && data[8] != "null") {
        $("#deleteFileIcon").css('display', 'block');
        $("#fileNameDisplay").text(data[8] ? newFileName : "");
        $("#sickFile").val("");
    };
    $('#leavetypeSick').text("Casual Leave");
    $('#btnSickLeaveSave').prop('title', 'Update');
    $('#sickLeaveModalName').text("Update");
    $('#sickLeaveModal').modal('show');

};

//#endregion

//Download File to check
//#region

$("#fileNameDisplay").click(function () {

    const obj = {
        fileName : fileName
    }

    $.ajax({
        url: $("#backendAPI_URL").val() + `api/File/DownloadFile`,
        method: 'POST',
        xhrFields: {
            responseType: 'blob' // important: tell jQuery we expect a binary file
        },
        headers: { // ✅ FIXED
            Authorization: 'Bearer ' + localStorage.getItem('jwtToken')
        },
        contentType: "application/json",
        data: JSON.stringify(obj),
        //data: JSON.stringify(),
        success: function (data, status, xhr) {
            // Create a URL for the file blob
            var blob = new Blob([data], { type: xhr.getResponseHeader('Content-Type') });
            var url = window.URL.createObjectURL(blob);

            // Create a temporary link to trigger download
            var a = document.createElement('a');
            a.href = url;

            // Get filename from Content-Disposition header if available
            var disposition = xhr.getResponseHeader('Content-Disposition');
            var filename = fileName;
            if (disposition && disposition.indexOf('attachment') !== -1) {
                var matches = /filename="?([^"]+)"?/.exec(disposition);
                if (matches != null && matches[1]) filename = matches[1];
            };
            var newFileName = filename.split("_");
            newFileName.shift();
            newFileName = newFileName.join("_");
            a.download = newFileName;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        },
        error: function () {
            alert('File download failed!');
        }
    });
});

//#endregion

//Delete file from Directory & DB
//#region

$('#deleteFileIcon').on('click', function (e) {
    e.stopPropagation(); // prevent triggering download
    swal({
        title: "Are you sure?",
        text: "You won't retrieve this record again!",
        icon: "warning",
        buttons: [
            'No, cancel it!',
            'Yes, I am sure!'
        ],
        dangerMode: true,
    }).then(function (isConfirm) {
        if (isConfirm) {
            deleteFile();
        }
        else {
            swal("Cancelled", "Your record is safe!", "error");
        }
    });
});

function deleteFile() {
    
    const obj = {
        fileName: fileName
    }
    $.ajax({
        url: $("#backendAPI_URL").val() + 'api/File/DeleteFile',
        method: 'DELETE',
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('jwtToken')
        },
        contentType: "application/json",
        data: JSON.stringify(obj),
        success: function (res) {
            $('#fileNameDisplay').text('');
            $('#deleteFileIcon').hide();
            SaveHandler(res);
            $("#sickFile").val("");
            $("#fileNameDisplay").text("");
            fileName = "";
        },
        error: function () {
            alert('Failed to delete file');
        }
    });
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