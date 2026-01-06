//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");
var role = localStorage.getItem("role");
var permissionRoleID = localStorage.getItem("permissionRoleID");

//#endregion
$(document).ready(function () {
    const objRole = {
        roleID: permissionRoleID
    }
    customAjax($("#backendAPI_URL").val() + "api/Roles/GetMenuAndRightsAgainstRoleID", "POST", objRole, populateRightsAccordion, errorHandler);
});

function populateRightsAccordion(response) {
    debugger
    var html = "";
    var option = "";
    for (var i = 0; i < response.masterMenu.length; i++) {
        var id = 0;
        id = i + 1;
        var show = "";
        if (i == 0) {
            show = "show";
        }
        if (response.masterMenu[i]["masterMenu"] != "DASHBOARD") {
            html += '<div class="accordion" id="accordionExample">';
            html += '<div class="accordion-item">';
            html += '<h2 class="accordion-header">';
            html += '<button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse' + id + '" aria-expanded="true" aria-controls="collapse' + id + '" style="font-weight: 800; border-bottom: solid; border-width: 2px; background: firebrick; color: white;">';
            html += response.masterMenu[i]["masterMenu"];
            html += '</button>';
            html += '</h2>';
            html += '<div id="collapse' + id + '" class="accordion-collapse collapse ' + show + '" data-bs-parent="#accordionExample" style="border-bottom: solid; border-left: solid; border-right: solid">';
            html += '<div class="accordion-body">';
            html += '<div class="row">';
            for (var j = 0; j < response.childMenu.length; j++) {
                if (response.childMenu[j]["masterMenuID"] == response.masterMenu[i]["masterMenuID"]) {
                    html += '<div class="col-sm-4" style="font-weight: 500; margin-top: 5px;">' + response.childMenu[j]["menuName"] + '</div>';
                    for (var k = 0; k < response.options.length; k++) {
                        if (response.options[k]["menuID"] == response.childMenu[j]["menuID"]) {
                            for (var l = 0; l < response.menuRights.length; l++) {

                                if (response.menuRights[l]["menuOptionID"] == response.options[k]["menuOptionID"]) {
                                    if (response.childMenu[j]["menuName"] == "Change Password") {
                                        debugger
                                    }
                                    if (response.childMenu[j]["menuName"].includes(" Data")) {
                                        if (response.menuRights[l]["value"] == true) {

                                            option += '<div class="col-sm-2" style="margin-top: 3px;">' +
                                                '<input style="margin-top: 3px;" type="checkbox" ' +
                                                'onclick="handleCheckboxClick(' + response.menuRights[l]["menuPermissionID"] + ', \'' + response.menuRights[l]["roleID"] + '\', \'' + response.menuRights[l]["value"] + '\', this)" checked/> ' +
                                                response.options[k]["menuOption"] +
                                                '</div>';
                                            option += '<div style="height: 0.1px;"></div>'; // Adds a 0.1px vertical space

                                        }
                                        else {

                                            option += '<div class="col-sm-2" style="margin-top: 3px;">' +
                                                '<input style="margin-top: 3px;" type="checkbox" ' +
                                                'onclick="handleCheckboxClick(' + response.menuRights[l]["menuPermissionID"] + ', \'' + response.menuRights[l]["roleID"] + '\', \'' + response.menuRights[l]["value"] + '\', this)"/> ' +
                                                response.options[k]["menuOption"] +
                                                '</div>';
                                            option += '<div style="height: 0.1px;"></div>'; // Adds a 0.1px vertical space

                                        }
                                    }
                                    else {
                                        const menuID = response.options[k]["menuID"];
                                        const filteredOptions = response.options.filter(option => option.menuID === menuID);
                                        const lengthOfMenuID = filteredOptions.length;

                                        if (lengthOfMenuID === 1) {
                                            option += '<div class="col-sm-2" style="margin-top: 3px;">';

                                            if (response.menuRights[l]["value"] == true) {
                                                option += '<input style="margin-top: 3px;" type="checkbox" ' +
                                                    'onclick="handleCheckboxClick(' + response.menuRights[l]["menuPermissionID"] + ', \'' + response.menuRights[l]["roleID"] + '\', \'' + response.menuRights[l]["value"] + '\', this)" checked/> ' +
                                                    response.options[k]["menuOption"];
                                            }
                                            else {
                                                option += '<input style="margin-top: 3px;" type="checkbox" ' +
                                                    'onclick="handleCheckboxClick(' + response.menuRights[l]["menuPermissionID"] + ', \'' + response.menuRights[l]["roleID"] + '\', \'' + response.menuRights[l]["value"] + '\', this)" /> ' +
                                                    response.options[k]["menuOption"];
                                            }
                                            option += '</div>';
                                            option += '<div class="col-sm-12" style="clear: both;"></div>';  // This clears the float and separates items visually
                                        }
                                        else {
                                            if (response.menuRights[l]["value"] == true) {
                                                option += '<div class="col-sm-2" style="margin-top: 3px;">' +
                                                    '<input style="margin-top: 3px;" type="checkbox" ' +
                                                    'onclick="handleCheckboxClick(' + response.menuRights[l]["menuPermissionID"] + ', \'' + response.menuRights[l]["roleID"] + '\', \'' + response.menuRights[l]["value"] + '\', this)" checked/> ' +
                                                    response.options[k]["menuOption"] +
                                                    '</div>';
                                            }
                                            else {
                                                option += '<div class="col-sm-2" style="margin-top: 3px;">' +
                                                    '<input style="margin-top: 3px;" type="checkbox" ' +
                                                    'onclick="handleCheckboxClick(' + response.menuRights[l]["menuPermissionID"] + ', \'' + response.menuRights[l]["roleID"] + '\', \'' + response.menuRights[l]["value"] + '\', this)" /> ' +
                                                    response.options[k]["menuOption"] +
                                                    '</div>';
                                            }
                                        }
                                    }
                                }

                            }
                        }
                    }
                    html = html + option;
                    option = "";
                }
            }
            html += '</div>';
            html += '</div>';
            html += '</div>';
            html += '</div>';
            html += '</div>';
            html += '<br />';
            $('#rightsDIV').append(html);
        }
        html = "";
    }
}


function errorHandler(xhr, status, error) {
    debugger;
}