function FillDropDown(fieldID, initialText, jsonData) {
    
    $("#" + fieldID).empty();
    var s = '<option value="0">' + initialText + '</option>';
    for (var i = 0; i < jsonData.length; i++) {
        s += '<option value="' + jsonData[i]["id"] + '">' + jsonData[i]["value"] + '</option>';
    }
    $("#" + fieldID).html(s);
};