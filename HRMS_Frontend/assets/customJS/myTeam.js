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

    loadMyTeam();
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');


});

//#endregion

//Data populate in Table
//#region

function loadMyTeam() {
    
    const obj = {
        reportingManagerID: localStorage.getItem("loginName")
    }
    customAjax($('#backendAPI_URL').val() + "api/MyTeam/GetMyTeamInfo", "POST", obj, SuccessHandler, errorHandler);
};

function SuccessHandler(response) {
    var html = '';
    for (var i = 0; i < response.length; i++) {
        html += `
        <div class="col-lg-4 col-md-6">
            <div class="card d-flex flex-row align-items-center p-3 shadow-sm">

                <img src="../assets/img/avatars/7.png"
                     alt="Profile Picture"
                     class="img-fluid rounded-circle me-3"
                     style="width:100px; height:100px; object-fit:cover;">

                <div>
                    <h5 class="mb-1">${response[i].empName}</h5>
                    <p class="mb-1"><strong>Emp ID:</strong> ${response[i].empID}</p>
                    <p class="mb-1"><strong>Designation:</strong> ${response[i].designation}</p>
                    <p class="mb-0"><strong>Department:</strong> ${response[i].department}</p>
                </div>
            </div>
        </div>`;
    }

    $("#employeeCards").html(html);
};

function errorHandler(response) {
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

    Bindbody(response, 'tblCasualLeaves', 1, 1);
};

function Bindbody(json, tablename, edit_rights, delete_rights) {
    var tr;
    var Edit_R = "";
    var Delete_R = "";
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        if (edit_rights == 1) {
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'><i style='font-size: 17px;' class='fa fa-edit' title='Edit' onclick='Edit(" + i + ")'></i></button>";
        }
        if (delete_rights == 1) {
            Delete_R = "<button class='btn btn-danger'style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].leaveID + "')></i> </button>";
        }
        tr = $('<tr/>');
        tr.append("<td style='display: none;'>" + json[i].leaveID + "</td>");
        tr.append("<td>" + json[i].refNo + "</td>");
        tr.append("<td>" + json[i].leaveFromDate + "</td>");
        tr.append("<td>" + json[i].leaveToDate + "</td>");
        tr.append("<td>" + json[i].reason + "</td>");
        tr.append("<td>" + json[i].leaveStatus + "</td>");
        tr.append("<td>" + json[i].pendingFrom + "</td>");
        tr.append("<td style='padding-top: 5px !important'>" + Edit_R + " " + Delete_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
        {
            "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
            "order": [[1, "desc"]]    // or "desc"
        });
};

//#endregion
