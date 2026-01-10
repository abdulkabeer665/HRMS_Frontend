//Declarations
//#region

var jwtToken = localStorage.getItem("jwtToken");
var jwtTokenExpiry = localStorage.getItem("jwtTokenExpiry");
var refreshToken = localStorage.getItem("refreshToken");
var loginName = localStorage.getItem("loginName");
var userName = localStorage.getItem("userName");
var badgeCountArray = [];
let pendingLeavesCount = 0;

//#endregion

//Document Load Function
//#region

$(document).ready(function pageLoad() {

    ////SignalR Calling
    //#region

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveAssetsCount", data => successHandler(data));

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveAssetsCountOnLocation", data => successHandler(data));

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveLastAssetPurchaseDate", data => successHandler(data));

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveTotalAssetsCost", data => successHandler(data));

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveHighestTotalAssetCost", data => successHandler(data));

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveUsersCount", data => successHandler(data));

    ////Registering Receive Chat Messages
    ////#region

    //registerSignalREvent($("#backendAPI_URL").val(), "dashboardHub", "ReceiveChatMessages", data => {
    //    if ($('#chatModal2').is(':visible') && conversationID) {
    //        debugger
    //        const hasMessageForActiveChat = data.some(
    //            msg => msg.conversationId === conversationID.toString()
    //        );

    //        if (hasMessageForActiveChat) {
    //            loadChatUI2(data); // ✅ runs only once
    //        }
    //    };

    //    const otherMessages = data.filter(msg => !conversationID || msg.conversationId !== conversationID.toString());
    //    if (otherMessages.length > 0) {
    //        const latestMsg = otherMessages[0];
    //        var mainHeading = latestMsg.title === "" ? "New Message" : "New Message - " + latestMsg.title
    //        toastr.info(`${latestMsg.userName}: ${latestMsg.message}`, mainHeading, {
    //            progressBar: true,
    //            closeButton: true,
    //            timeOut: 7000,
    //            onclick: function () {
    //                debugger
    //                if (conversationID === latestMsg.conversationId && $('#chatModal2').hasClass('show')) {  //If the same chat modal is open whose message is received then the animation will be ignored.
    //                    return;
    //                }

    //                conversationID = latestMsg.conversationId;
    //                //assetName = latestMsg.astDesc;

    //                const $chatBody = $('#chatBody2');               //Taking all attributes in a constant
    //                const $chatTitle = $('#chatModal2Name');         //Taking all attributes in a constant
    //                $chatTitle.addClass('chat-title-change');       //Adding class to Chat Modal Header Name

    //                setTimeout(() => {
    //                    assetName = latestMsg.userName;
    //                    $chatTitle.text(assetName);
    //                    $chatTitle.removeClass('chat-title-change');//Removing class from Chat Modal Header Name
    //                }, 200);    //Showing animation after timeout for smooth transition

    //                /* ---- animate chat body ---- */
    //                $chatBody.addClass('chat-fade-out');

    //                setTimeout(() => {
    //                    openChat2(conversationID, latestMsg.userName, "");
    //                    $chatBody.removeClass('chat-fade-out')
    //                        .addClass('chat-fade-in');

    //                    setTimeout(() => {
    //                        $chatBody.removeClass('chat-fade-in');
    //                    }, 250);

    //                }, 200);

    //                // open modal only if closed
    //                if (!$('#chatModal2').hasClass('show')) {
    //                    $('#chatModal2').modal('show');
    //                }
    //            }
    //        });
    //    };
    //});

    ////#endregion

    //#endregion

    //CustomAjax Calling
    //#region

    //Employee Info
    //#region

    const empIDObj = {
        empID: localStorage.getItem("empID")
    };

    customAjax($("#backendAPI_URL").val() + "api/Dashboard/GetEmployeeInfoAgainstEmpID", "POST", empIDObj, empInfoSuccessHandler, empInfoErrorHandling);

    function empInfoSuccessHandler(response) {
        $("#empID").text(response[0]["empID"]);
        $("#empName").text(response[0]["empName"]);
        $("#design").text(response[0]["designation"]);
        $("#deptName").text(response[0]["department"]);
        $("#reptMgr").text(response[0]["reportingManager"]);
        $("#roleName").text(response[0]["role"]);
        localStorage.setItem("employeePhoto", $("#backendAPI_URL").val() + response[0].fileName.replaceAll("\\", "/"));
        $("#dasboardEmployeePhoto").attr('src', localStorage.getItem('employeePhoto'));
    };

    function empInfoErrorHandling(response) {
        if (xhr.status === 401) {
            alert("Invalid username or password.");
        } else {
            alert("Transaction failed: " + (xhr.responseJSON?.message || error));
        }
    };

    //#endregion

    //Leaves Entitled Availed Against EmpID
    //#region

    customAjax($("#backendAPI_URL").val() + "api/Dashboard/GetLeavesEntitledAvailedAgainstEmpID", "POST", empIDObj, empLeavesAvailedSuccessHandler, empLeavesAvailedErrorHandling);

    function empLeavesAvailedSuccessHandler(response) {
        let rows = '';
        if (!response || response.length === 0) {
            $("#empLeavesBody").html(
                `<tr><td colspan="4" class="text-center text-muted">No data found</td></tr>`
            );
            return;
        };
        for (let i = 0; i < response.length; i++) {
            rows += `<tr>
                    <td>${response[i].leaveTitle}</td>
                    <td class="text-center">${response[i].totalLeaves}</td>
                    <td class="text-center">${response[i].leavesAvailed}</td>
                    <td class="text-center">${response[i].totalLeaves - response[i].leavesAvailed}</td>
                </tr>
            `;
            //<td class="text-center fw-bold 
            //        ${response[i].leavesAvailed === response[i].totalLeaves ? 'text-danger' : 'text-success'}">
            //    ${response[i].totalLeaves - response[i].leavesAvailed}
            //</td>
        };
        $("#empLeavesBody").html(rows);
    };

    function empLeavesAvailedErrorHandling(response) {
        if (xhr.status === 401) {
            alert("Invalid username or password.");
        } else {
            alert("Transaction failed: " + (xhr.responseJSON?.message || error));
        }
    };

    //#endregion

    //Badge Count and Dashboard Menus Handling
    //#region

    //Pending Leaves Count
    //#region

    if (roleID != 2) {
        const pendingLeavesCountReq = {
            roleID: localStorage.getItem("roleID"),
            reportingManagerID: localStorage.getItem("loginName")
        };

        customAjax($("#backendAPI_URL").val() + "api/Dashboard/PendingLeavesCountAgainstRoleID", "POST", pendingLeavesCountReq, pendingLeavesCountSuccessHandling, pendingLeavesCountErrorHandling);

        function pendingLeavesCountSuccessHandling(response) {
            var res = 0;
            for (let index = 0; index < response.length; index++) {
                res += Number(response[index].pendingLeavesCount);
            };

            pendingLeavesCount = res;
        };

        function pendingLeavesCountErrorHandling(response) {
            if (xhr.status === 401) {
                alert("Invalid username or password.");
            } else {
                alert("Transaction failed: " + (xhr.responseJSON?.message || error));
            }
        }
    };

    //#endregion

    const leavesCount = {
        empID: localStorage.getItem("empID")
    };

    customAjax($("#backendAPI_URL").val() + "api/Dashboard/LeavesCountAgainstEmpID", "POST", leavesCount, leavesCountSuccessHandling, leavesCountErrorHandling);

    function leavesCountSuccessHandling(response) {
        for (var i = 0; i < 3; i++) {
            if (i == 0) {
                badgeCountArray.push(response.table[0])
            }
            else if (i == 1) {
                badgeCountArray.push(response.table1[0])
            }
            else {
                badgeCountArray.push(response.table2[0])
            }
        };

        const dashboardMenusObj = {
            roleID: localStorage.getItem("roleID")
        };

        //Dashboard Menus
        //#region

        customAjax($("#backendAPI_URL").val() + "api/Dashboard/DashboardMenusAgainstRoleID", "POST", dashboardMenusObj, dashboardSuccessHandling, dashboardErrorHandling);
        function dashboardSuccessHandling(dashboardMenusResponse) {
            var dashboardMenu = '';
            for (var i = 0; i < dashboardMenusResponse.length; i++) {
                var url = $("#frontendAPI_URL").val() + dashboardMenusResponse[i].url, count = 0, badgeHtml = '';
                if (dashboardMenusResponse[i].dashMenuName === "Casual Leaves") {
                    count = badgeCountArray[0]["casualBadgeCount"];
                }
                else if (dashboardMenusResponse[i].dashMenuName === "Sick Leaves") {
                    count = badgeCountArray[1]["sickBadgeCount"];
                }
                else if (dashboardMenusResponse[i].dashMenuName === "Annual Leaves") {
                    count = badgeCountArray[2]["annualBadgeCount"];
                }
                else if (dashboardMenusResponse[i].dashMenuName === "Pending Leaves") {
                    count = pendingLeavesCount
                }
                if (count > 0) 
                    badgeHtml = `<span class="menu-badge blink">${count}</span>`;
                dashboardMenu += `<div class="col-lg-2 col-md-3 col-sm-4 col-6 mb-4">
                    <div class="card h-100 hover-pop text-center position-relative" style="cursor:pointer;" onclick="openDashboardMenu('${url}')">${badgeHtml}
                        <div class="card-body">
                            <img src="../assets/img/HRModule/DashboardIcons/${dashboardMenusResponse[i].icon}" class="img-fluid mb-2" style="max-width:70px;" />
                            <h6 class="card-title mb-0">${dashboardMenusResponse[i].dashMenuName}</h6>
                        </div>
                    </div>
                </div>`;
            };
            $("#dashboardMenus").html(dashboardMenu);
        };

        function dashboardErrorHandling(dashboardMenusResponse) {
            if (xhr.status === 401) {
                alert("Invalid username or password.");
            } else {
                alert("Transaction failed: " + (xhr.responseJSON?.message || error));
            }
        };

        //#endregion

    };

    function leavesCountErrorHandling(response) {
        if (xhr.status === 401) {
            alert("Invalid username or password.");
        } else {
            alert("Transaction failed: " + (xhr.responseJSON?.message || error));
        }
    }

    //#endregion

    //#endregion

});

//#endregion

//Page routing
//#region

function openDashboardMenu(res) {
    window.location.href = res;
};

//#endregion