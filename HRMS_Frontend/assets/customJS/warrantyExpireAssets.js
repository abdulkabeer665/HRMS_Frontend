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
    customAjax($('#backendAPI_URL').val() + "api/Dashboard/GetAllAssetsWarrantyExpiry", "GET", null, FillGridHandler, errorHandler);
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

    Bindbody(response, 'tblAddressTemplates', 1, 1)
};

function Bindbody(json, tablename, edit_rights, delete_rights) {
    
    console.log(json)
    var tr;
    var Edit_R = "";
    var Delete_R = "";
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        //if (edit_rights == 1) {
        //    Edit_R = "<button class='btn btn-primary' style='width: 35px;'><i style='font-size: 17px;' class='fa fa-edit' title='Edit' onclick='Edit(" + i + ")'></i></button>";

        //}
        //if (delete_rights == 1) {
        //    Delete_R = "<button class='btn btn-danger'style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].id + "')></i> </button>";
        //}
        tr = $('<tr/>'); debugger
        //tr.append("<td style='display: none;'>" + json[i].id + "</td>");
        tr.append("<td>" + json[i].assetDescription + "</td>");
        tr.append("<td>" + json[i].purDate.split("T")[0].split("-").reverse().join("-") + "</td>");
        tr.append("<td>" + json[i].warrantyMonths + "</td>");
        tr.append("<td>" + json[i].warrantyExpirationDate.split("T")[0].split("-").reverse().join("-") + "</td>");
        tr.append("<td>" + json[i].warrantyDaysRemaining + "</td>");
        var color = "";
        if (json[i].priorityDefinition == "High Priority") {
            color = "red";
        }
        else if (json[i].priorityDefinition == "Medium Priority") {
            color = "orange";
        }
        else if (json[i].priorityDefinition == "Low Priority") {
            color = "green";
        }
        else {
            color = "black";
        }
        tr.append("<td style='color: " + color + ";'>" + json[i].priorityDefinition + "</td>");

        //tr.append("<td style='padding-top: 5px !important'>" + Edit_R + " " + Delete_R + "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    $("#" + tablename).DataTable(
        {
            "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">',
            "order": [[4, "desc"]]    // or "desc"
        });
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

//Save or Update button function
//#region

$('#btnsave').click(function () {
    if ($('#txtAreaAddressTemplate').val() == '') {
        alert("Address Description is required.");
        return;
    }
    else {
        var flag = $('#btnsave').attr('title');
        const obj = {
            addressDesc: $('#txtAreaAddressTemplate').val(),
            isDeleted: isDeletedValue
        }
        if (flag == "Save") {
            obj.addressID = 0;
            customAjax($('#backendAPI_URL').val() + "api/AddressTemplate/InsertAddressTemplate", "POST", obj, SaveHandler, errorHandler);

        }
        else {
            obj.addressID = $("#txtHidden_ID").val();
            customAjax($('#backendAPI_URL').val() + "api/AddressTemplate/UpdateAddressTemplate", "POST", obj, SaveHandler, errorHandler);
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