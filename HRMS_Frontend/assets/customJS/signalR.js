
//const signalRManager = {
//    connections: {}
//};

//function signalR_Fn(backendURL, hubName) {
//    if (signalRManager.connections[hubName]) {
//        return signalRManager.connections[hubName];
//    }
//    const connection = new signalR.HubConnectionBuilder().withUrl(backendURL + hubName).withAutomaticReconnect().configureLogging(signalR.LogLevel.None).build();
//    connection.start().catch(err => console.error(`SignalR error (${hubName}):`, err));
//    signalRManager.connections[hubName] = connection;
//    return connection;
//}

//const signalRManager = {
//    connections: {}
//};

//function signalR_Fn(backendURL, hubName) {
//    if (signalRManager.connections[hubName]) {
//        return signalRManager.connections[hubName];
//    }

//    const connection = new signalR.HubConnectionBuilder()
//        .withUrl(backendURL + hubName)
//        .withAutomaticReconnect()
//        .configureLogging(signalR.LogLevel.None)
//        .build();

//    connection.start().catch(err =>
//        console.error(`SignalR error (${hubName}):`, err)
//    );

//    signalRManager.connections[hubName] = connection;
//    return connection;
//}

const signalRManager = {
    connections: {}
};

function signalR_Fn(backendURL, hubName) {
    if (signalRManager.connections[hubName]) return signalRManager.connections[hubName];

    const connection = new signalR.HubConnectionBuilder()
        .withUrl(backendURL + hubName)
        .withAutomaticReconnect()
        .configureLogging(signalR.LogLevel.None)
        .build();

    connection.start().catch(err => console.error(`SignalR error (${hubName}):`, err));

    signalRManager.connections[hubName] = connection;
    return connection;
}

function registerSignalREvent(backendURL, hubName, eventName, callback) {
    const connection = signalR_Fn(backendURL, hubName);
    connection.off(eventName); // remove previous handlers
    connection.on(eventName, callback);
}


