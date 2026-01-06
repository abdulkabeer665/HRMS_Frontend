//Custom Modal Include
//#region

$(document).on("click", ".open-modal", function () {
    var modalId = $(this).data("target");
    $(modalId).modal("show");
});


function joinChatGroup(astID) {
    sharedConnection.invoke("JoinGroup", astID)
        .catch(err => console.error(err.toString()));
}

//endregion