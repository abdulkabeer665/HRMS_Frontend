//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var role = localStorage.getItem("role");
var designation = localStorage.getItem("designation");

//#endregion

//Document Ready
//#region

$(document).ready(function () {

    $("#userName").text(userName);
    $("#role").text(role);
    $("#designation").text(designation);

    //Get Menus Against RoleID
    //#region

    const obj = {
        roleID : roleID
    };

    customAjax($("#backendAPI_URL").val() + "api/Menu/GetAllMenus", "POST", obj, menuHandler, errorHandler);

    function menuHandler(response) {

        var currentPath = window.location.pathname;
        for (var i = 0; i < response.parentMenu.length; i++) {
            var isParentActive = false;
            var menuHTML = '';
            menuHTML += '<li class="menu-item">';
            menuHTML += '<a href="javascript:void(0);" class="menu-link menu-toggle">';
            var iconSize = "";
            if (response.parentMenu[i].icon == "fa fa-calendar-check") {
                iconSize = "style='font-size: 20px;'";
            }
            menuHTML += '<i ' + iconSize + ' class="menu-icon tf-icons ' + response.parentMenu[i].icon + '"></i>';
            menuHTML += '<div>' + response.parentMenu[i].parentMenuName + '</div>';
            menuHTML += '</a>';
            menuHTML += '<ul class="menu-sub">';
            for (var j = 0; j < response.childMenu.length; j++) {
                if (response.parentMenu[i].parentMenuID === response.childMenu[j].parentMenuID) {
                    var isActive = currentPath.indexOf(response.childMenu[j].linkPage.replace("..", "")) !== -1;    //if it is 0 means TRUE and else it is FALSE
                    if (isActive) {
                        isParentActive = true;
                    };
                    if (currentPath == "/Roles/RoleRightPermission" && response.childMenu[j].linkPage.replace("..", "") == "/Roles/Index") {
                        isActive = true;
                        isParentActive = true;
                    };
                    menuHTML += '<li class="menu-item ' + (isActive ? 'active' : '') + '" onclick="storeMenuID(' + response.childMenu[j].menuID + ')">';
                    menuHTML += '<a href="' + response.childMenu[j].linkPage + '" class="menu-link">';
                    menuHTML += '<div>' + response.childMenu[j].menuName + '</div>';
                    menuHTML += '</a>';
                    menuHTML += '</li>';
                };
            };
            menuHTML += '</ul>';
            menuHTML += '</li>';
            $('#sidebarMenu').append(menuHTML);
            if (isParentActive) {
                $('#sidebarMenu > li:last').addClass('active open');
            };
        };
    };
    
    function errorHandler(xhr, status, error) {
        if (xhr.status === 401) {
            alert("Invalid username or password.");
        }
        else {
            alert("Login failed: " + (xhr.responseJSON?.message || error));
        }
    };

    //#endregion

});

//#endregion

//Saving MenuID for rights
//#region

function storeMenuID(value) {
    localStorage.setItem('menuID', value);
};

//#endregion