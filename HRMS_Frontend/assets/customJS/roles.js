//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");

//#endregion

//Page load calls
//#region

$(document).ready(function () {

    loadGridAjax();

});

//#endregion

//Modal Close functions
//#region

$('#roleModalCls').click(function () {
    //$('#roleModal').modal('hide');
    $('#roleFormContainer')
        .removeClass('fade-slide-in')
        .addClass('fade-slide-out');

    setTimeout(function () {
        $('#roleFormContainer')
            .addClass('d-none')
            .removeClass('fade-slide-out');

        // show table again
        $('#roleTableContainer')
            .show()
            .removeClass('fade-slide-out')
            .addClass('fade-slide-in');
    }, 400);
});

$('#btnRoleClose').click(function () {
    //$('#roleModal').modal('hide');
    $('#roleFormContainer')
        .removeClass('fade-slide-in')
        .addClass('fade-slide-out');

    setTimeout(function () {
        $('#roleFormContainer')
            .addClass('d-none')
            .removeClass('fade-slide-out');

        // show table again
        $('#roleTableContainer')
            .show()
            .removeClass('fade-slide-out')
            .addClass('fade-slide-in');
    }, 400);
});

//#endregion

//Data populate in Table
//#region

function loadGridAjax() {
    customAjax($('#backendAPI_URL').val() + "api/Roles/GetAllRoles", "GET", null, FillGridHandler, errorHandler);
};

function FillGridHandler(response) {
    Bindbody(response, 'tblRoles', 1, 1)
};

function Bindbody(json, tablename, edit_rights, delete_rights) {

    var tr;

    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        var Edit_R = "";
        var Delete_R = "";
        var View_R = "";
        if (edit_rights == 1 ) {
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-edit \" title=\"Edit\" onclick=Edit('" + i + "')></i></button>";
        }
        if (delete_rights == 1) {
            Delete_R = "<button class='btn btn-danger' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\" title=\"Delete\" onclick=Delete('" + json[i].roleID + "')></i> </button>";
        }
        //if (delete_rights == 1 && (json[i]["pendingFrom"] != "Manager")) {
            Role_Rights_R = "<button class='btn btn-secondary' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-shield\" title=\"Role Right Permissions\" onclick=Route('" + json[i].roleID + "')></i> </button>";
        //}
        tr = $('<tr/>');
        tr.append("<td style='display: none;'>" + json[i].roleID + "</td>");
        tr.append("<td>" + json[i].description + "</td>");
        tr.append("<td style='padding-top: 5px !important; text-align: center'>" + Edit_R + " " + Delete_R + " " + Role_Rights_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
    {
        "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
        "order": [[1, "asc"]]    // or "desc"
    });
};

//#endregion

//Route function
//#region

function Route(roleID) {
    localStorage.setItem("permissionRoleID", roleID);
    window.location.href = $("#frontendAPI_URL").val() + "Roles/RoleRightPermission";
};

//#endregion

//Add button function
//#region

$('#btnRoleAdd').click(function () {

    $('#roleTableContainer')
        .addClass('fade-slide-out');

    setTimeout(function () {
        $('#roleTableContainer').hide();

        // reset form
        $('#hdnRoleID').val('');
        $('#roleDesc').val('');
        $('#roleModalName').text("Add");

        // show form
        $('#roleFormContainer')
            .removeClass('d-none')
            .addClass('fade-slide-in');
    }, 400);

    //$('#hdnRoleID').val('');
    //$('#roleDesc').val('');
    //$('#roleModalName').text("Add");
    
});

//#endregion

//Save or Update button function
//#region

$('#btnRoleSave').click(function () {
    if ($("#roleDesc").val().trim() == "") {
        alert("Description is required.");
        return;
    }
    else {

        var flag = $('#btnRoleSave').attr('title');
        const obj = {
            description: $('#roleDesc').val(),
        };
        if (flag == "Save") {
            customAjax($('#backendAPI_URL').val() + "api/Roles/InsertRole", "POST", obj, SaveHandler, errorHandler);
        }
        else {
            obj.roleID = $('#hdnRoleID').val();
            customAjax($('#backendAPI_URL').val() + "api/Roles/UpdateRoleInfo", "POST", obj, SaveHandler, errorHandler);
        };
    };
});

//#endregion

//APIs response Handler
//#region

function SaveHandler(response) {

    var str = response.message;
    if (str.includes("Already")) {
        swal({
            title: "Role Details Error",
            text: response.message,
            icon: "warning",
            button: "OK",
        }).then((exist) => {
            if (exist) {
                //loadGridAjax();
            }
        });
    }
    else {
        swal({
            title: "Role Details Success",
            text: response.message,
            icon: "success",
            button: "OK",
        }).then((Save) => {
            if (Save) {
                $('#roleModal').modal('hide');
                loadGridAjax();
            }
        });
    };
};

function errorHandler(xhr, status, error) {
    // Optional: disable button to prevent multiple clicks

    if (xhr.status == 409) {
        alert(xhr.responseJSON.message);
    };
}

//#endregion

//Edit button function
//#region

function Edit(dataTableIndex) {
    var table = $('#tblRoles').DataTable();
    var data = table.row(dataTableIndex).data();
    $('#hdnRoleID').val(data[0]);
    $('#roleDesc').val(data[1]);
    $('#roleModal').modal('show');
    $('#btnRoleSave').prop('title', 'Update');
    $('#roleModalName').text("Update");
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
            const obj = {
                roleID: res
            };
            customAjax($('#backendAPI_URL').val() + "api/Roles/DeleteRole", "POST", obj, SaveHandler, errorHandler);
        }
        else {
            swal("Cancelled", "Your record is safe!", "error");
        };
    });
};

//#endregion