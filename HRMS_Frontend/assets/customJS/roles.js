//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");

//#endregion

//Page load calls
//#region

$(document).ready(function () {

    loadGridAjax();
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');

});

//#endregion

//Modal Close functions
//#region

$('#cls').click(function () {
    $('#modal-lg').modal('hide');
});

$('#btnclose').click(function () {
    $('#modal-lg').modal('hide');
});

//#endregion

//Data populate in Table
//#region

function loadGridAjax() {
    customAjax($('#backendAPI_URL').val() + "api/Roles/GetRolesforDD", "GET", null, FillGridHandler, errorHandler);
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

    //<i class="fas fa-shield-alt"></i>

    Bindbody(response, 'tblRoles', 1, 1)
};

function Bindbody(json, tablename, edit_rights, delete_rights//, role_rights_rights
) {
    var tr;
    var Edit_R = "";
    var Delete_R = "";
    var Role_Rights_R = "";
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        if (edit_rights == 1) {
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-edit \" title=\"Edit\" onclick=Edit('" + i + "')></i></button>";
        }
        if (delete_rights == 1) {
            Delete_R = "<button class='btn btn-danger' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\" title=\"Delete\" onclick=Delete('" + json[i].id + "')></i> </button>";
        }
        //if (post_rights == 1) {
        Role_Rights_R = "<button class='btn btn-secondary' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-shield\" title=\"Role Right Permissions\" onclick=Route('" + json[i].id + "')></i> </button>";
        //}
        //else {
        //    Post_R = "<button disabled class='btn btn-success'> <i  class=\"fa fa-paper-plane\"  title=\"Post\"   onclick=Post('" + json[i].guid + "')></i> </button>";
        //}
        tr = $('<tr/>');
        tr.append("<td>" + json[i].id + "</td>");
        tr.append("<td>" + json[i].value + "</td>");
        tr.append("<td style='padding-top: 5px !important'>" + Edit_R + " " + Delete_R + " " + Role_Rights_R +
            "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable({"dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">'});
};

//#endregion

//Route function
//#region

function Route(roleID) {
    localStorage.setItem("permissionRoleID", roleID);
    window.location.href = $("#frontendAPI_URL").val() + "Security/RoleRightPermission";
};

//#endregion

//Add button function
//#region

$('#btnadd').click(function () {
    $('#hdnRoleID').val('');
    $('#roleDesc').val('');
    $('#modalName').text("Add");
    $('#modal-lg').modal('show');
});

//#endregion

//Save or Update button function
//#region

$('#btnsave').click(function () {

    if ($('#txtloginName').val() == '') {
        alert("Login Name is required.")
        return;
    }
    else if ($('#txtuserName').val() == '') {
        alert("User Name is required.")
        return;
    }
    else if ($('#rolesDD').val() == 0) {
        alert("Role must be selected.")
        return;
    }
    else if ($("#password").val() == "") {
        alert("Password is required.")
        return;
    }
    else if ($("#confirmPass").val() == "") {
        alert("Confirm Password is required.");
        return;
    }
    else if ($("#password").val() != $("#confirmPass").val()) {
        alert("Password & Confirm Password not matched.")
        return;
    }
    else if (userAccessValue == 0) {
        alert("User access control is required.")
        return;
    }
    else {

        var flag = $('#btnsave').attr('title');
        const objUser = {
            loginName: $('#txtloginName').val(),
            userName: $('#txtuserName').val(),
            password: $("#password").val(),
            roleID: $("#rolesDD").val(),
            isDeleted: isDeletedValue,
            userAccess: userAccessValue
        }
        if (flag == "Save") {
            objUser.add = 1;
            customAjax($('#backendAPI_URL').val() + "api/Users/InsertAppUser", "POST", objUser, SaveHandler, errorHandler);

        }
        else {
            objUser.update = 1;
            customAjax($('#backendAPI_URL').val() + "api/Users/UpdateAppUser", "POST", objUser, SaveHandler, errorHandler);
        }
    }
});

//#endregion

//APIs response Handler
//#region

function SaveHandler(response) {

    var str = response.message;
    if (str.includes("Already")) {
        swal({
            title: response.message + "...",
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
            title: response.message + "...",
            icon: "success",
            button: "OK",
        }).then((Save) => {
            if (Save) {
                $('#modal-lg').modal('hide');
                loadGridAjax();
            }
        })
    }
};

function errorHandler(xhr, status, error) {
    // Optional: disable button to prevent multiple clicks

    if (xhr.status == 409) {
        alert(xhr.responseJSON.message);
    }
    //$('#loginLoader').hide();
    //$('#btnLoginText').text('Login');
    //$("#btnLogin").prop('disabled', false);
    //if (xhr.status === 401) {
    //    alert("Invalid username or password.");
    //} else {
    //    alert("Login failed: " + (xhr.responseJSON?.message || error));
    //}
}

//#endregion

//Edit button function
//#region

function Edit(dataTableIndex) {
    
    var table = $('#tblRoles').DataTable();
    var data = table.row(dataTableIndex).data();
    $('#hdnRoleID').val(data[0]);
    $('#roleDesc').val(data[1]);
    $('#modal-lg').modal('show');
    $('#btnsave').prop('title', 'Update');
    $('#modalName').text("Update");
};

//#endregion

//Delete button function
//#region

function Delete(res) {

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
            const objUser = {
                loginName: res
            };

            customAjax($('#backendAPI_URL').val() + "api/Users/DeleteAppUser", "POST", objUser, SaveHandler, errorHandler);

        }
        else {
            swal("Cancelled", "Your record is safe!", "error");
        }
    });
};

//#endregion