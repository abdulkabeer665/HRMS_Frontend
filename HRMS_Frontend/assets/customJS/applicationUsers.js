//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var userAccessValue = 0;
var modalStatus = 0
var isDeletedValue = false;

//#endregion

//Page load calls
//#region

$(document).ready(function () {

    loadGridAjax();
    $('#rolesDD').select2({
        width: '100%',
        dropdownParent: $('#modal-lg'), // crucial fix
    });
    roleGUID = localStorage.getItem('RoleID');
    menuID = localStorage.getItem('menuID');
    fillDropDownofRoles("rolesDD", "Select Role");
    
});

//#endregion

//Modal Close functions
//#region

$('#cls').click(function () {
    $('#modal-lg').modal('hide');
    modalStatus = 0;
});

$('#btnclose').click(function () {
    $('#modal-lg').modal('hide');
    modalStatus = 0;
});

//#endregion

//Data populate in Table
//#region

function loadGridAjax() {

    customAjax($('#backendAPI_URL').val() + "api/Users/GetAllAppUsers", "GET", null, FillGridHandler, errorHandler);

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
    
    Bindbody(response, 'tblAppUsers', 1, 1)
};

function Bindbody(json, tablename, edit_rights, delete_rights//, post_rights
) {
    var tr;
    var Edit_R = "";
    var Delete_R = "";
    var Post_R = "";
    $("#" + tablename).DataTable().destroy();
    $("#" + tablename + ' tbody').empty();
    for (var i = 0; i < json.length; i++) {
        if (edit_rights == 1) {
            //Edit_R = "<i class=\"fas fa-edit\" style='cursor: pointer;' title=\"Edit\" onclick=Edit('" + json[i].guid + "')></i> ";
            /*Edit_R = "<button class='btn btn-primary' style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-edit \"  title=\"Edit\"  onclick=Edit('" + json[i].loginName + "')></i></button>";*/
            Edit_R = "<button class='btn btn-primary' style='width: 35px;'> \
    <i style='font-size: 17px;' class='fa fa-edit' title='Edit' onclick='Edit(\"" + json[i].loginName + "\", " + i + ")'></i>\
</button>";

        }
        if (delete_rights == 1) {
            //Delete_R = "<i  class=\"far fa-trash-alt\" style='cursor: pointer;' title=\"Delete\" onclick=Delete('" + json[i].guid + "')></i>";
            Delete_R = "<button class='btn btn-danger'style='width: 35px;'> <i style='font-size: 17px;' class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].loginName + "')></i> </button>";
        }
        //if (post_rights == 1) {
        //    if (json[i].status == "Prepared") {
        //        Post_R = "<button class='btn btn-success'> <i  class=\"fa fa-paper-plane\"  title=\"Post\"   onclick=Post('" + json[i].guid + "')></i> </button>";
        //    }
        //    else {
        //        Post_R = "<button disabled class='btn btn-success'> <i  class=\"fa fa-paper-plane\"  title=\"Post\"   onclick=Post('" + json[i].guid + "')></i> </button>";
        //    }
        //}
        tr = $('<tr/>');
        tr.append("<td>" + json[i].loginName + "</td>");
        tr.append("<td>" + json[i].userName + "</td>");
        tr.append("<td>" + json[i].role + "</td>");
        let checked = json[i].isDeleted ? "" : "checked"; // unchecked = Inactive (true), checked = Active (false)
        let toggleHTML = `
    <div class="grid-toggle-container" style="display:flex; align-items:center;">
        <label class="switch" style="margin-top: -40px;">
            <input type="checkbox" class="grid-toggle-switch" data-loginName="${json[i].loginName}" ${checked}>
            <span class="slider"></span>
        </label>
        <span class="status-text" style="margin-left:8px; font-weight:bold; color:${json[i].isDeleted ? 'red' : 'green'}">
            ${json[i].isDeleted ? 'Inactive' : 'Active'}
        </span>
    </div>
`;

        tr.append("<td>" + toggleHTML + "</td>");
        tr.append("<td>" + json[i].userAccess + "</td>");
        //if (json[i].status == "Prepared") {
        //    tr.append("<td style='padding-top: 5px !important'> <button class='btn btn-primary'>  <i  class=\"fa fa-edit \"  title=\"Edit\"  onclick=Edit('" + i + "')></i></button> <button class='btn btn-danger'> <i  class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].guid + "')></i> </button><button style='margin-left: 5px;' class='btn btn-success'> <i  class=\"fa fa-paper-plane\"  title=\"Post\"   onclick=Post('" + json[i].guid + "')></i> </button></td>");
        //}
        //else {
        //    tr.append("<td style='padding-top: 5px !important'> <button class='btn btn-primary'>  <i  class=\"fa fa-edit \"  title=\"Edit\"  onclick=Edit('" + i + "')></i></button> <button class='btn btn-danger'> <i  class=\"fa fa-trash\"  title=\"Delete\"   onclick=Delete('" + json[i].guid + "')></i> </button><button disabled style='margin-left: 5px;' class='btn btn-success'> <i  class=\"fa fa-paper-plane\"  title=\"Post\"   onclick=Post('" + json[i].guid + "')></i> </button></td>");
        //}
        tr.append("<td style='padding-top: 5px !important'>" + Edit_R + " " + Delete_R + //" " + Post_R +
            "</td>");
        $("#" + tablename + ' tbody').append(tr);
    };
    //var orderColumn = columnMapping["devi"]; // Use the column name to get the index
    $("#" + tablename).DataTable(
    {
        //"order": [[orderColumn, 'asc']], // Order by the calculated column index. For no order use "order": [],
        "dom": '<"row justify-content-between top-information"lf>rt<"row justify-content-between bottom-information"ip><"clear">'
    });
};

//#endregion

//Switch toggle in Modal
//#region

$(document).on('change', '.toggle-switch', function () {
    const newValue = $(this).is(':checked');
    $('.status-text-modal').text(newValue ? 'Active' : 'Inactive').css('color', newValue ? 'green' : 'red');
    if (modalStatus == 1) {
        isDeletedValue = true;
    }
});

//#endregion

//Switch toggle in Table
//#region

$(document).on('change', '.grid-toggle-switch', function () {
    var checkbox = this;                    // ← save reference
    var newValue = $(checkbox).is(':checked');
    var msg = "";
    if (!newValue) {
        msg = "The user will not be able to do any activity in the software!"
    } else {
        msg = "The user will be able to do any activity in the software as per assinged role!"
    }

    const loginNameRes = $(checkbox).data('loginname');

    swal({
        title: "Are you sure?",
        text: msg,
        icon: "warning",
        buttons: ['No, cancel it!', 'Yes, I am sure!'],
        dangerMode: true,
    }).then(function (isConfirm) {

        if (isConfirm) {
            var isDeletedValue = !newValue;
            const objUser = {
                loginName: loginNameRes,
                isDeleted: isDeletedValue,
                inactive: 1
            };
            customAjax($('#backendAPI_URL').val() + "api/Users/InactiveAppUser", "POST", objUser, SaveHandler, errorHandler);
        }
        else {
            newValue = !newValue;
            $(checkbox).prop('checked', newValue);
            $(checkbox).closest('.grid-toggle-container').find('.status-text').text(newValue ? 'Active' : 'Inactive').css('color', newValue ? 'green' : 'red');
            swal("Cancelled", "User remains " + (newValue ? "Active" : "Inactive") + "!", "error");
        }
    });
});

//#endregion

//Add button function
//#region

$('#btnadd').click(function () {
    document.querySelectorAll('input[name="userAccess"]').forEach(function (radio) {
        radio.checked = false;
    });
    $('#txtloginName').prop('disabled', false);
    $('#txtloginName').val('');
    $('#txtuserName').val('');
    $('#rolesDD').val('0').trigger('change');
    $('#password').val('');
    $('#confirmPass').val('');
    $('#activeInactiveCheckbox').prop('checked', true)
    $('.status-text-modal').text('Active').css('color', 'green');
    $('#modalName').text("Add");
    $('#modal-lg').modal('show');
    modalStatus = 1;
});

//#endregion

//Fill Dropdown of Roles
//#region

function fillDropDownofRoles(fieldID, initialText) {

    $.ajax({
        url: $('#backendAPI_URL').val() + "api/Roles/GetRolesforDD",
        type: 'GET',
        contentType: 'application/json', // Set the content type based on your API requirements
        data: JSON.stringify({}), // Adjust the payload format based on your API
        headers: {
            'Authorization': 'Bearer ' + jwtToken
        },
        success: function (data) {
            FillDropDown(fieldID, initialText, data);
        },
        error: function (jqXHR, textStatus, errorThrown) {
            // Handle the error
            console.log('AJAX Error: ' + textStatus, errorThrown);
            console.log(jqXHR.responseText); // Log the response for more details
        }
    });

};

//#endregion

//Password validation
//#region

$("#confirmPass").on("input", function () { // Use input event for real-time validation
    var password = $("#password").val();
    var confirmPass = $("#confirmPass").val();

    if (password === confirmPass) {
        $("#checkPasswordText").text("Password matched").css("color", "green");
    } else {
        $("#checkPasswordText").text("Password not matched").css("color", "red");
    }
});

$("#password").on("input", function () { // Use input event for real-time validation

    if ($("#confirmPass").val() != "") {

        var password = $("#password").val();
        var confirmPass = $("#confirmPass").val();

        if (password === confirmPass) {
            $("#checkPasswordText").text("Password matched").css("color", "green");
        } else {
            $("#checkPasswordText").text("Password not matched").css("color", "red");
        }
    }
    else {
        $("#checkPasswordText").text("");
    }
});

//#endregion

//Toggle type Password to Confirm Password & vice-versa
//#region

document.addEventListener("DOMContentLoaded", function () {
    function togglePasswordVisibility(inputId, iconId) {
        const passwordField = document.getElementById(inputId);  // Get the password field
        const togglePasswordIcon = document.getElementById(iconId);  // Get the icon
        if (passwordField && togglePasswordIcon) {
            togglePasswordIcon.addEventListener("click", function () {
                const isPasswordVisible = passwordField.type === "password";  // Check if password is hidden
                passwordField.type = isPasswordVisible ? "text" : "password";  // Toggle password visibility

                // Toggle the icon class (eye icon change)
                togglePasswordIcon.innerHTML = isPasswordVisible
                    ? '<i class="bx bx-show"></i>'  // Change to 'show' icon when password is visible
                    : '<i class="bx bx-hide"></i>';  // Change to 'hide' icon when password is hidden
            });
        }
    };
    togglePasswordVisibility("password", "togglePassword");
    togglePasswordVisibility("confirmPass", "toggleConfirmPass");
});

//#endregion

//Radio button switch function
//#region

// Get all radio buttons with name "userAccess"
const userAccessRadioButtons = document.querySelectorAll('input[name="userAccess"]');

// Add change event listener to each radio button
userAccessRadioButtons.forEach(radio => {
    radio.addEventListener('change', function () {
        // Get the selected radio button value when changed
        const userAccess = document.querySelector('input[name="userAccess"]:checked');

        if (userAccess) {
            userAccessValue = userAccess.value;
        }
    });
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

function Edit(value, dataTableIndex) {
    $('#txtloginName').prop('disabled', true);
    const objUser = {
        loginName : value
    }
    $.ajax({
        url: $('#backendAPI_URL').val() + "api/Users/GetAppUserByLoginName",
        type: 'POST',
        contentType: 'application/json', // Set the content type based on your API requirements
        data: JSON.stringify( objUser ), // Adjust the payload format based on your API
        headers: {
            'Authorization': 'Bearer ' + jwtToken
        },
        success: function (response) {
            // Handle the successful response
            var table = $('#tblAppUsers').DataTable();
            var data = table.row(dataTableIndex).data();
            editResponseHandler(response, data);
        },
        error: function (jqXHR, textStatus, errorThrown) {
            // Handle the error
            console.log('AJAX Error: ' + textStatus, errorThrown);
            console.log(jqXHR.responseText); // Log the response for more details
        }
    })
};

function editResponseHandler(response, data) {
    
    var statusText = $(data[3]).find('.status-text').text().trim();  // Get the status text (Inactive or Active)

    if (statusText === 'Inactive') {
        $('#activeInactiveCheckbox').prop('checked', false);  // Uncheck the checkbox
        $('.status-text-modal').text('Inactive').css('color', 'red');
    } else {
        $('#activeInactiveCheckbox').prop('checked', true);  // Check the checkbox
        $('.status-text-modal').text('Active').css('color', 'green');
    }
    $('#txtloginName').val(data[0]);
    $('#txtuserName').val(data[1]);
    $('#rolesDD').val(response[0]["roleID"]).trigger('change');
    $('#password').val(response[0]["password"]);
    $('#confirmPass').val(response[0]["password"]);
    var userAccess = response[0]["userAccess"];
    userAccessValue = userAccess
    if (userAccess === 1) {
        $('#webApp').prop('checked', true);
    } else if (userAccess === 2) {
        $('#mobileApp').prop('checked', true);
    } else if (userAccess === 3) {
        $('#both').prop('checked', true);
    };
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