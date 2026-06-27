var io = require('socket.io').listen(process.env.PORT || 3000);
var users = {};

io.sockets.on('connection', function(socket) {
    socket.on('client_connected', function(pl) {
        users[socket.id] = pl;
        io.sockets.emit('send_data', objectValues(users));
    });

    socket.on('update_coords', function(pos) {
        if (users[socket.id]) {
            users[socket.id].x = pos.x;
            users[socket.id].y = pos.y;
            io.sockets.emit('send_data', objectValues(users));
        }
    });

    socket.on('on_user_click', function(data) {
        socket.broadcast.emit('on_server_click', data);
    });

    socket.on('disconnect', function() {
        delete users[socket.id];
        io.sockets.emit('send_data', objectValues(users));
    });
});

function objectValues(obj) {
    var arr = [];
    for (var k in obj) arr.push(obj[k]);
    return arr;
}