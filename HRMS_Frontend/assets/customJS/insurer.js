//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var isDeletedValue = false;

//#endregion

//Page load calls
//#region

$(document).ready(function () {

    loadGridAjax();
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');

});

//#endregion

//Insurer Modal Close functions
//#region

$('#insurerModalCls').click(function () {
    $('#insurerModal').modal('hide');
});

$('#btnInsurerClose').click(function () {
    $('#insurerModal').modal('hide');
});

//#endregion

//Data populate in Table
//#region

function loadGridAjax() {
    customAjax($('#backendAPI_URL').val() + "api/Insurer/GetInsurers", "GET", null, FillGridHandler, errorHandler);
};

function FillGridHandler(response) {

    var btnedit_ = 0;
    var btndel_ = 0;
    var btnadd_ = "btnadd";

    //getMenuOptions(roleGUID, menuID, yourToken, function (rights) {

    //    // Bind the body after getMenuOptions completes successfully
    //    Bindbody(response, 'tblInsurers', rights["Edit"], rights["Delete"], rights["Post"]);

    //    // Handle btnadd_ based on hasRight and btnadd_ status
    //    if (btnadd_ == "btnadd" && rights["Add"] == 1) {

    //        //$('#' + btnadd_).prop('disabled', false);
    //        $('#' + btnadd_).css('display', 'block');
    //    }
    //});

    Bindbody(response, 'tblInsurers', 1, 1)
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
            Delete_R = "<button class='btn btn-danger'style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].id + "')></i> </button>";
        }
        tr = $('<tr/>');
        tr.append("<td style='display: none;'>" + json[i].id + "</td>");
        tr.append("<td>" + json[i].value + "</td>");

        tr.append("<td style='padding-top: 5px !important'>" + Edit_R + " " + Delete_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
        {
            "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
            "order": [[1, "asc"]]    // or "desc"
        });
};

//#endregion

//Add button function
//#region

$('#btnInsurerAdd').click(function () {
    $('#txtHidden_ID').val('');
    $('#txtInsurer').val('');
    $('#insurerModalName').text("Add");
    $('#btnInsurerSave').prop('title', 'Save');
});

//#endregion

//Save or Update button function
//#region

$('#btnInsurerSave').click(function () {
    if ($('#txtInsurer').val() == '') {
        alert("Insurer Name is required.");
        return;
    }
    else {
        var flag = $('#btnInsurerSave').attr('title');
        const obj = {
            insName: $('#txtInsurer').val(),
            isDeleted: isDeletedValue
        }
        if (flag == "Save") {
            obj.insCode = 0;
            customAjax($('#backendAPI_URL').val() + "api/Insurer/InsertInsurer", "POST", obj, SaveHandler, errorHandler);

        }
        else {
            obj.insCode = $("#txtHidden_ID").val();
            customAjax($('#backendAPI_URL').val() + "api/Insurer/UpdateInsurer", "POST", obj, SaveHandler, errorHandler);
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
                $('#insurerModal').modal('hide');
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
    var table = $('#tblInsurers').DataTable();
    var data = table.row(rowID).data();
    $('#txtHidden_ID').val(data[0]);
    $('#txtInsurer').val(data[1]);
    $('#insurerModal').modal('show');
    $('#btnInsurerSave').prop('title', 'Update');
    $('#insurerModalName').text("Update");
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
                insCode : ID,
                isDeleted: 1
            };
            customAjax($('#backendAPI_URL').val() + "api/Insurer/DeleteInsurer", "POST", obj, SaveHandler, errorHandler);
        }
        else {
            swal("Cancelled", "Your record is safe!", "error");
        }
    });
};

//#endregion