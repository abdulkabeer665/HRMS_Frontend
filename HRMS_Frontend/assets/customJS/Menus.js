//Declaration
//#region

var jwtToken = localStorage.getItem("jwtToken");
var roleID = localStorage.getItem("roleID");
var userName = localStorage.getItem("userName");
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

    //customAjax($("#backendAPI_URL").val() + "api/Menus/GetMenusAgainstRoleID", "POST", obj, successHandler, errorHandler);

    function successHandler(response) {
        
        var menuData = '';
        var addedMainMenus = {};  // Object to track added main menus

        // Get the current page URL (path)
        var currentPath = window.location.pathname;

        // Loop through the response array to create main menu items
        for (var i = 0; i < response.length; i++) {
            var mainMenu = response[i];

            // If the main menu has already been added, skip it
            if (addedMainMenus[mainMenu.masterMenuID]) {
                continue;
            }

            // Mark this main menu as added (first time it is processed)
            addedMainMenus[mainMenu.masterMenuID] = true;

            // Find the submenus for this main menu by checking if their parentID matches the masterMenuID
            var submenus = [];
            for (var j = 0; j < response.length; j++) {
                if (response[j]["parentID"] === mainMenu["masterMenuID"]) {
                    submenus.push(response[j]);
                }
            }

            // Check if any submenu is active, by checking if its menuURL matches the current page
            var isMainMenuActive = currentPath.indexOf(mainMenu.menuURL) !== -1;
            var isAnySubmenuActive = false;

            // Loop through submenus and check if any are active
            for (var k = 0; k < submenus.length; k++) {
                var submenu = submenus[k];
                if (currentPath.indexOf(submenu.menuURL) !== -1) {
                    isAnySubmenuActive = true;
                    break; // No need to check further, if we found an active submenu
                }
            }

            // If the main menu is active or any submenu is active, we mark it as open and active
            var isMenuOpenAndActive = isMainMenuActive || isAnySubmenuActive;

            // Create the main menu item
            menuData += '<li class="menu-item ' + (isMenuOpenAndActive ? 'active open' : '') + '">';
            menuData += '<a href="javascript:void(0);" class="menu-link menu-toggle">';
            menuData += '<i class="menu-icon tf-icons bx ' + mainMenu["icon"] + '"></i>';
            menuData += '<div class="text-truncate" data-i18n="' + mainMenu["masterMenu"] + '">' + mainMenu["masterMenu"] + '</div>';
            menuData += '</a>';

            // If submenus are found, create the submenu list
            if (submenus.length > 0) {
                menuData += '<ul class="menu-sub ' + (isMenuOpenAndActive ? 'show' : '') + '">';

                // Loop through submenus and create their list items
                for (var k = 0; k < submenus.length; k++) {
                    var submenu = submenus[k];
                    var isSubmenuActive = currentPath.indexOf(submenu.menuURL) !== -1;
                    menuData += '<li class="menu-item ' + (isSubmenuActive ? 'active' : '') + '">';
                    menuData += '<a href="' + submenu.menuURL + '" class="menu-link">';
                    menuData += '<div class="text-truncate" data-i18n="Analytics">' + submenu["menuName"] + '</div>';
                    menuData += '</a>';
                    menuData += '</li>';
                }

                menuData += '</ul>';
            }

            menuData += '</li>';
        }

        // Set the HTML content of the side menu
        $("#sideMenu").html(menuData);
    };
    
    function errorHandler(xhr, status, error) {
    
        if (xhr.status === 401) {
            alert("Invalid username or password.");
        } else {
            alert("Login failed: " + (xhr.responseJSON?.message || error));
        }
    };

    //#endregion

});

//#endregion