var isRefreshing = false;
var refreshQueue = [];

function getJwtToken() {
    return localStorage.getItem("jwtToken");
}

function getRefreshToken() {
    return localStorage.getItem("refreshToken");
}

function getTokenExpiry() {
    return localStorage.getItem("jwtTokenExpiry");
}

function isTokenExpired() {
    const expiryStr = getTokenExpiry();
    if (!expiryStr) return true;

    const expiry = new Date(expiryStr);  // ISO format from backend
    return new Date() >= expiry;
}

function callApi(url, method, data, token, success, error) {
    const isFormData = data instanceof FormData;
    
    $.ajax({
        url: url,
        method: method,
        data: isFormData ? data : (data ? JSON.stringify(data) : null),
        contentType: isFormData ? false : "application/json",
        processData: isFormData ? false : true, // ✅ Must be false for FormData
        beforeSend: function (xhr) {
            if (token) {
                xhr.setRequestHeader("Authorization", "Bearer " + token);
            }
        },
        success: function (res) {
            if (typeof success === "function") success(res);
        },
        error: function (xhr) {
            if (typeof error === "function") error(xhr);
        }
    });
};

function refreshJwtToken(success, error) {
    if (isRefreshing) {
        refreshQueue.push({ success, error });
        return;
    }

    isRefreshing = true;

    $.ajax({
        url: $("#backendAPI_URL").val() + "api/Authenticate/RefreshToken",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({
            jwtToken: getJwtToken(),
            refreshToken: getRefreshToken()
        }),
        success: function (res) {
            localStorage.setItem("jwtToken", res.token);
            localStorage.setItem("refreshToken", res.refreshTokenNew);
            localStorage.setItem("jwtTokenExpiry", res.validTill);

            isRefreshing = false;

            // Resume queued calls
            refreshQueue.forEach(q => q.success(res.token));
            refreshQueue = [];

            success(res.token);
        },
        error: function (xhr) {
            isRefreshing = false;

            refreshQueue.forEach(q => q.error(xhr));
            refreshQueue = [];

            if (error) error(xhr);
        }
    });
};

function customAjax(url, method, data, success, error) {
    const token = getJwtToken();

    // Login / Public API
    if (!token) {
        callApi(url, method, data, null, success, error);
        return;
    }

    // Token valid
    if (!isTokenExpired()) {
        callApi(url, method, data, token, success, error);
        return;
    }

    // Token expired → refresh
    refreshJwtToken(
        newToken => callApi(url, method, data, newToken, success, error),
        () => {
            alert("Session expired. Please login again.");
            window.location.href = "/Authenticate/Login";
        }
    );
}
