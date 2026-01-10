//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var empID = localStorage.getItem("empID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var isDeletedValue = false;

//#endregion

//Page load calls
//#region

$(document).ready(function () {
    pendingLeavesCountBadge();
    $('#btnCasualLeavesCount').addClass('d-none');
    $("#tableHeaderTitle").text(" Casual Leaves");
    loadGridAjax(1);
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');
});

//#endregion

//Pending Leaves Count
//#region

function pendingLeavesCountBadge() {
    
    if (roleID != 2) {
        const pendingLeavesCountReq = {
            roleID: localStorage.getItem("roleID"),
            reportingManagerID: localStorage.getItem("loginName")
        };

        customAjax($("#backendAPI_URL").val() + "api/Dashboard/PendingLeavesCountAgainstRoleID", "POST", pendingLeavesCountReq, pendingLeavesCountSuccessHandling, pendingLeavesCountErrorHandling);

        function pendingLeavesCountSuccessHandling(response) {
            $("#casualLeavesCount").text(response[0]["pendingLeavesCount"]);
            $("#sickLeavesCount").text(response[1]["pendingLeavesCount"]);
            $("#annualLeavesCount").text(response[2]["pendingLeavesCount"]);
        };

        function pendingLeavesCountErrorHandling(response) {
            if (xhr.status === 401) {
                alert("Invalid username or password.");
            } else {
                alert("Transaction failed: " + (xhr.responseJSON?.message || error));
            }
        };
    };
};

//#endregion

//Button Handling
//#region

$("#btnCasualLeavesCount").click(function () {
    $('#btnCasualLeavesCount').addClass('d-none');
    $("#tableHeaderTitle").text(" Casual Leaves");
    $('#btnAnnualLeavesCount').removeClass('d-none');
    $('#btnSickLeavesCount').removeClass('d-none');
    loadGridAjax(1);
});

$("#btnSickLeavesCount").click(function () {
    $('#btnCasualLeavesCount').removeClass('d-none');
    $('#btnAnnualLeavesCount').removeClass('d-none');
    $('#btnSickLeavesCount').addClass('d-none');
    $("#tableHeaderTitle").text(" Sick Leaves");
    loadGridAjax(2);
});

$("#btnAnnualLeavesCount").click(function () {
    $('#btnCasualLeavesCount').removeClass('d-none');
    $('#btnSickLeavesCount').removeClass('d-none');
    $('#btnAnnualLeavesCount').addClass('d-none');
    $("#tableHeaderTitle").text(" Annual Leaves");
    loadGridAjax(3);
});

//#endregion

//Modal Close functions
//#region

$('#casualLeaveModalCls').click(function () {
    $('#casualLeaveModal').modal('hide');
});

$('#btnCasualLeaveClose').click(function () {
    $('#casualLeaveModal').modal('hide');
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

//Data populate in Table
//#region

function loadGridAjax(leaveTypeReq) {
    const pendingLeavesReq = {
        leaveType : leaveTypeReq,
        roleID: localStorage.getItem("roleID"),
        reportingManagerID: localStorage.getItem("loginName")
    }
    customAjax($('#backendAPI_URL').val() + "api/Leaves/PendingLeaves", "POST", pendingLeavesReq, FillGridHandler, errorHandler);
};

function FillGridHandler(response) {

    var btnedit_ = 0;
    var btndel_ = 0;
    var btnadd_ = "btnadd";

    //By default Casual Leaves loads so hide its button and show other buttons
    

    //getMenuOptions(roleGUID, menuID, yourToken, function (rights) {

    //    // Bind the body after getMenuOptions completes successfully
    //    Bindbody(response, 'tblInventory', rights["Edit"], rights["Delete"], rights["Post"]);

    //    // Handle btnadd_ based on hasRight and btnadd_ status
    //    if (btnadd_ == "btnadd" && rights["Add"] == 1) {

    //        //$('#' + btnadd_).prop('disabled', false);
    //        $('#' + btnadd_).css('display', 'block');
    //    }
    //});
    
    Bindbody(response, 'tblPendingLeaves', 1, 1);
};

function Bindbody(json, tablename, edit_rights, delete_rights) {

    var tr;
    var Edit_R = "";
    var Delete_R = "";
    var Action_R = "";
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        if (edit_rights == 1 && localStorage.getItem("roleID") == "2") {
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'><i style='font-size: 17px;' class='fa fa-edit' title='Edit' onclick='Edit(" + i + ")'></i></button>";
        }
        if (delete_rights == 1 && localStorage.getItem("roleID") == "2") {
            Delete_R = "<button class='btn btn-danger'style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].leaveID + "')></i> </button>";
        }
        if (delete_rights == 1 && (localStorage.getItem("roleID") != "2")) {
            /*Action_R = "<button class='btn btn-success'style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-check\"  title=\"Action\"  onclick=Action('" + json[i].encryptedRefNo + "')></i> </button>";*/
            Action_R = "<button class='btn btn-primary' style='width: 35px;'> \
<i style='font-size: 17px;' class='fa fa-align-justify' title='Action' \
onclick=\"Action('" + json[i].encryptedRefNo + "', '" + json[i].leaveType + "', '" + json[i].empID + "')\"></i> \
</button>";

        }
        tr = $('<tr/>');
        tr.append("<td style='display: none;'>" + json[i].leaveID + "</td>");
        tr.append("<td>" + json[i].refNo + "</td>");
        tr.append("<td style='display: none;'>" + json[i].encryptedRefNo + "</td>");
        tr.append("<td>" + json[i].empID + "</td>");
        tr.append("<td>" + json[i].empName + "</td>");
        tr.append("<td>" + json[i].leaveFromDate + "</td>");
        tr.append("<td>" + json[i].leaveToDate + "</td>");
        tr.append("<td>" + json[i].leaveType + "</td>");
        tr.append("<td>" + json[i].leaveStatus + "</td>");
        tr.append("<td>" + json[i].pendingFrom + "</td>");
        tr.append("<td style='padding-top: 5px !important; text-align: center'>" + Edit_R + " " + Delete_R + " " + Action_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
        {
            "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
            "order": [[1, "desc"]]    // or "desc"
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
    $("#empID").text(res[0]["empID"]);
    $("#reportingManger").text(res[0]["reportingManager"]);
    $("#reportingManagerID").val(res[0]["reportingManagerID"]);
    $("#empName").text(res[0]["empName"]);
    $("#dept").text(res[0]["department"]);
    $("#design").text(res[0]["designation"]);
};

function responseError(res) {

};

//#endregion

//APIs response Handler
//#region

function errorHandler(xhr, status, error) {
    if (xhr.status == 409) {
        alert(xhr.responseJSON.message);
    }
}

//#endregion

//Edit button function
//#region

function Edit(rowID) {
    var table = $('#tblCustodians').DataTable();
    var data = table.row(rowID).data();
    $('#txtHidden_ID').val(data[0]);
    $('#txtCustodianCode').val(data[1]);
    $('#txtCustodianName').val((data[2]).replace(/&amp;/g, "&"));
    $('#txtCustodianPhone').val(data[3]);
    $('#txtCustodianEmail').val(data[4]);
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
                custodianID: ID,
                isDeleted: 1
            };
            customAjax($('#backendAPI_URL').val() + "api/Custodian/DeleteCustodian", "POST", obj, SaveHandler, errorHandler);
        }
        else {
            swal("Cancelled", "Your record is safe!", "error");
        }
    });
};

//#endregion

//Action button function
//#region

function Action(ID, leaveType, requestorEmpID) {
    localStorage.setItem('requestorEmpID', requestorEmpID);
    window.location.href =
        $("#frontendAPI_URL").val() + "Leave/ViewLeaveDetails?id=" + encodeURIComponent(ID) + "&leaveType=" + encodeURIComponent(leaveType);
};

//#endregion