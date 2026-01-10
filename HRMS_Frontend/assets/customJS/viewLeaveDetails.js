//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var fileName = "";
var leaveType = "";

//#endregion

//Page load calls
//#region

$(document).ready(function () {
    const urlParams = new URLSearchParams(window.location.search);
    const refNoReq = urlParams.get('id');
    const leaveType = urlParams.get('leaveType');
    var leaveTypeReq = "";
    leaveTypeReq = leaveType != "Annual Leave" ? "SickCasual" : "Annual";
    const leaveInfoReq = {
        leaveType: leaveTypeReq,
        refNo: refNoReq
    };
    loadPageData(leaveInfoReq);
    getEmployeeInfo();
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');

});

//#endregion

//Data populated on Page
//#region

function loadPageData(obj) {
    customAjax($('#backendAPI_URL').val() + "api/Leaves/GetLeaveInfoAgainstRefNo", "POST", obj, FillPageHandler, errorHandler);
};

function FillPageHandler(response) {
    leaveType = response[0]["leaveType"];
    if (response[0]["leaveType"] == "Sick Leave") {
        $("#attachmentDiv").removeClass("d-none");
        fileName = response[0]["fileName"];
        var parts = response[0]["fileName"].split("_");
        parts.shift();
        let newFileName = parts.join("_");
        if (response[0]["fileName"] != "" && response[0]["fileName"] != "null") {
            $("#fileNameDisplay").text(response[0]["fileName"] ? newFileName : "");
        };
    };

    $("#refNo").text(response[0]["refNo"]);
    $("#fromDate").text(response[0]["leaveFromDate"]);
    $("#toDate").text(response[0]["leaveToDate"]);
    $("#reqDate").text(response[0]["requestDate"]);
    $("#reason").text(response[0]["reason"]);
    $("#pendingFrom").text(response[0]["pendingFrom"]);
    $("#reptMgrText").text(response[0]["reportingManager"]);
    $("#leaveID").val(response[0]["leaveID"]);

    var leaveType = 1;  //Casual Leave
    if (response[0]["leaveType"] == "Sick Leave") {
        leaveType = 2;
    }
    const obj = {
        leaveType: leaveType,
        empID: localStorage.getItem("requestorEmpID")
    }

    customAjax($('#backendAPI_URL').val() + "api/Leaves/GetLeaveAvailedAgainstLeaveType", "POST", obj, FillGridHandler, errorHandler);

    
    
    if (response[0]["managerApproved"] != null) {
        $("#managerRemarks").prop('disabled', true);
        $("#managerRemarks").val(response[0]["managerRemarks"]);
        $("#managerApproved").css('display', 'block');
        $("#managerApprovedText").text(response[0]["managerApproved"]);        
        $("#managerApprovedDate").css('display', 'block');
        $("#managerApprovedDateText").text(response[0]["managerApprovedDate"]);
        $("#btnManagerApprove").hide();
        $("#btnManagerReject").hide();
    };
    if (role == "Employee" && response[0]["managerApproved"] == "Approved" && (response[0]["hrApproved"] != "")) {
    /*if (role == "Employee" && response[0]["managerApproved"] == "Approved" && (response[0]["hrApproved"] == "" || response[0]["hrApproved"] == "Approved")) {*/
        $("#HRSection").removeClass("d-none");
        $("#hrRemarks").prop('disabled', true);
        $("#hrName").text(response[0]["hrName"]);
        $("#hrRemarks").val(response[0]["hrRemarks"]);
        $("#hrApproved").css('display', 'block');
        $("#hrApprovedText").text(response[0]["hrApproved"]);
        $("#hrApprovedDate").css('display', 'block');
        $("#hrApprovedDateText").text(response[0]["hrApprovedDate"]);
        $("#btnHRApprove").hide();
        $("#btnHRReject").hide();
    }
    if (role == "Employee" && response[0]["managerApproved"] == "Rejected") {
        return;
    }
    if (role == "Human Resource" && response[0]["managerApproved"] == "Approved" && (response[0]["hrApproved"] == "" || response[0]["hrApproved"] == "Approved")) {
        $("#HRSection").removeClass("d-none");
        $("#hrName").text(response[0]["hrName"]);
        $("#hrRemarks").val(response[0]["hrRemarks"]);
    }
};

//#endregion

//Fill Grid of Leave History
//#region

function FillGridHandler(response) {

    Bindbody(response, 'tblLeaveHistory')
};

function Bindbody(json, tablename) {
    var tr;
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {        
        tr = $('<tr/>');
        tr.append("<td>" + json[i].refNo + "</td>");
        tr.append("<td>" + json[i].requestDate + "</td>");
        tr.append("<td>" + json[i].leaveFromDate + "</td>");
        tr.append("<td>" + json[i].leaveToDate + "</td>");
        tr.append("<td>" + json[i].reason + "</td>");
        tr.append("<td>" + json[i].leaveStatus + "</td>");
        if ($("#refNo").text() == json[i].refNo) {
            tr.append("<td>" + json[i].pendingFrom + " - <span style= 'color: green;'> Current Leave</span></td>");
        }
        else {
            tr.append("<td>" + json[i].pendingFrom + "</td>");
        }
        
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
    {
        "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
        "order": [[2, "desc"]]    // or "desc"
    });
};

//#endregion

//Get Employee Info
//#region

function getEmployeeInfo() {
    const employeeInfo = {
        empID: localStorage.getItem('requestorEmpID')
    };
    customAjax($('#backendAPI_URL').val() + "api/Dashboard/GetEmployeeInfoAgainstEmpID", "POST", employeeInfo, responseSuccess, responseError);
};

function responseSuccess(res) {

    $("#empID").text(res[0]["empID"]);
    $("#reptMgr").text(res[0]["reportingManager"]);
    $("#reportingManagerID").val(res[0]["reportingManagerID"]);
    $("#empName").text(res[0]["empName"]);
    $("#roleName").text(res[0]["role"]);
    $("#dept").text(res[0]["department"]);
    $("#design").text(res[0]["designation"]);
};

function responseError(res) {

};

//#endregion

//Add button function
//#region

$('#btnadd').click(function () {
    $('#txtHidden_ID').val('');
    $('#txtAreaAddressTemplate').val('');
    $('#modalName').text("Add");
    $('#btnsave').prop('title', 'Save');
    $('#modal-lg').modal('show');
});

//#endregion

//Go back function
//#region

$("#btnBackToPendingLeaves").click(function () {
    if (role == "Employee") {
        window.location.href = $("#frontendAPI_URL").val() + "Leave/CasualLeaves";
    }
    else {
        window.location.href = $("#frontendAPI_URL").val() + "Leave/PendingLeaves";
    }

});

//#endregion

//Get Current Date
//#region

function getCurrentDate() {
    const today = new Date(); // Current date & time

    // Format as "YYYY-MM-DD HH:mm:ss.SSS"
    return today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, '0') + "-" +
        String(today.getDate()).padStart(2, '0') + " " +
        String(today.getHours()).padStart(2, '0') + ":" +
        String(today.getMinutes()).padStart(2, '0') + ":" +
        String(today.getSeconds()).padStart(2, '0') + "." +
        String(today.getMilliseconds()).padStart(3, '0');

};

//#endregion

//Manager Approve button function
//#region

$('#btnManagerApproved').click(function () {
    
    var today = getCurrentDate();
    var managerApprovedDate = today;

    if (leaveType != "Sick Leave") {
        const leaveReqParams = {
            leaveID: $("#leaveID").val(),
            managerApproved: "Approved",
            managerApprovedDate: managerApprovedDate,
            managerRemarks: $("#managerRemarks").val(),
            leaveStatus: 2,
            pendingFrom: "HR"
        };
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateCasualLeave", "POST", leaveReqParams, SaveHandler, errorHandler);
    }
    else {
        const formData = new FormData();
        formData.append("LeaveID", $("#leaveID").val());
        formData.append("RefNo", $("#refNo").text());
        formData.append("ManagerApproved", "Approved");
        formData.append("ManagerApprovedDate", managerApprovedDate);
        formData.append("ManagerRemarks", $("#managerRemarks").val());
        formData.append("LeaveStatus", 2);
        formData.append("PendingFrom", "HR");
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateSickLeave", "POST", formData, SaveHandler, errorHandler);
    }
    
});

//#endregion

//Manager Reject button function
//#region

$('#btnManagerRejected').click(function () {

    var today = getCurrentDate();
    var managerApprovedDate = today;

    if (leaveType != "Sick Leave") {
        const leaveReqParams = {
            leaveID: $("#leaveID").val(),
            managerApproved: "Rejected",
            managerApprovedDate: managerApprovedDate,
            managerRemarks: $("#managerRemarks").val(),
            leaveStatus: 3,
            pendingFrom: "Rejected"
        };
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateCasualLeave", "POST", leaveReqParams, SaveHandler, errorHandler);
    }
    else {
        const formData = new FormData();
        formData.append("LeaveID", $("#leaveID").val());
        formData.append("RefNo", $("#refNo").text());
        formData.append("ManagerApproved", "Rejected");
        formData.append("ManagerApprovedDate", managerApprovedDate);
        formData.append("ManagerRemarks", $("#managerRemarks").val());
        formData.append("LeaveStatus", 3);
        formData.append("PendingFrom", "Rejected");
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateSickLeave", "POST", formData, SaveHandler, errorHandler);
    }
    

});

//#endregion

//HR Approve button function
//#region

$('#btnHRApproved').click(function () {
    
    var today = getCurrentDate();
    var hrApprovedDate = today;

    if (leaveType != "Sick Leave") {
        const leaveReqParams = {
            leaveID: $("#leaveID").val(),
            hrApproved: "Approved",
            hrApprovedDate: hrApprovedDate,
            hrRemarks: $("#hrRemarks").val(),
            leaveStatus: 3,
            pendingFrom: "Closed"
        };
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateCasualLeave", "POST", leaveReqParams, SaveHandler, errorHandler);
    }
    else {
        const formData = new FormData();
        formData.append("LeaveID", $("#leaveID").val());
        formData.append("RefNo", $("#refNo").text());
        formData.append("HrApproved", "Approved");
        formData.append("HrApprovedDate", hrApprovedDate);
        formData.append("HrRemarks", $("#hrRemarks").val());
        formData.append("LeaveStatus", 3);
        formData.append("PendingFrom", "Closed");
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateSickLeave", "POST", formData, SaveHandler, errorHandler);
    };

});

//#endregion

//HR Reject button function
//#region

$('#btnHRRejected').click(function () {
    
    var today = getCurrentDate();
    var hrApprovedDate = today;

    if (leaveType != "Sick Leave") {
        const leaveReqParams = {
            leaveID: $("#leaveID").val(),
            hrApproved: "Rejected",
            hrApprovedDate: hrApprovedDate,
            hrRemarks: $("#hrRemarks").val(),
            leaveStatus: 3,
            pendingFrom: "Rejected"
        };
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateCasualLeave", "POST", leaveReqParams, SaveHandler, errorHandler);
    }
    else {
        const formData = new FormData();
        formData.append("LeaveID", $("#leaveID").val());
        formData.append("RefNo", $("#refNo").text());
        formData.append("HrApproved", "Rejected");
        formData.append("HrApprovedDate", hrApprovedDate);
        formData.append("HrRemarks", $("#hrRemarks").val());
        formData.append("LeaveStatus", 3);
        formData.append("PendingFrom", "Rejected");
        customAjax($('#backendAPI_URL').val() + "api/Leaves/UpdateSickLeave", "POST", formData, SaveHandler, errorHandler);
    };
});

//#endregion

//APIs response Handler
//#region

function SaveHandler(response) {

    var str = response.status;
    if (str.includes("401")) {
        swal({
            title: "Leave Application Error",
            text: response.message + "...",
            icon: "warning",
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
                //$('#modal-lg').modal('hide');
                window.location.href = $("#frontendAPI_URL").val() + "Leave/PendingLeaves";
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
    var table = $('#tblAddressTemplates').DataTable();
    var data = table.row(rowID).data();
    $('#txtHidden_ID').val(data[0]);
    $('#txtAreaAddressTemplate').val(data[1]);
    $('#modal-lg').modal('show');
    $('#btnsave').prop('title', 'Update');
    $('#modalName').text("Update");
};

//#endregion

//Delete button function
//#region

function Delete(ID) {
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
            const obj = {
                addressID: ID,
                isDeleted: 1
            };
            customAjax($('#backendAPI_URL').val() + "api/AddressTemplate/DeleteAddressTemplate", "POST", obj, SaveHandler, errorHandler);
        }
        else {
            swal("Cancelled", "Your record is safe!", "error");
        }
    });
};

//#endregion

//Download File to check
//#region

$("#fileNameDisplay").click(function () {

    const obj = {
        fileName: fileName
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