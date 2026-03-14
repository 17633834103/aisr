/**
 * 已模块化
 * Created on 16/12/19.
 */
require.config({
    urlArgs:"date="+_Config_.date.getDate(),
    paths:_PATH_
});

define(["jquery","socket.io"],function($, io){

    var SocketIOInit = window.SocketIOInit = {
        // socketIOAddress: "",
        socket: null,
        ocsSocket:null,
        initSocket: function () {
            // , {transports:['polling']}
            var socket = SocketIOInit.socket = io.connect(window.srSocketIOPath,
                {path:"/sr",
                    query: {
                        'agentId':user.staffId
                    },
                    transports: ['websocket']
                });
            this.bindEvent();
            return socket;
        },

        // initNocsSocket: function () {
        //     var ocsServerOpts =
        //         {
        //             query: {
        //                 'X-OCS': 'asiainfo'
        //             },
        //         }
        //     var ocsSocket = SocketIOInit.ocsSocket = io.connect(window.ocsServer,ocsServerOpts);
        //     return ocsSocket;
        // },

        bindEvent: function () {
            console.log("SocketIO bindEvent");

            // IE9上导致事件重复绑定 add By liuwenfa
            // $(window).bind('beforeunload', function(){
            //     if(SoftPhone.isSignIn){
            //         SocketIOInit.signOut();
            //         OcsSoftPhone.signOut();
            //     }
            //
            //     OcsSoftPhone.logOut();
            //     SocketIOInit.socket.disconnect();
            // });

            // 绑定链接事件 在链接后进行登录操作
            SocketIOInit.socket.on('connect', function () {
                console.log("[ncs]connect success");

            });

            SocketIOInit.socket.on("ocs:sr_remind",function (data) {
                console.log("获取到消息提醒=="+JSON.stringify(data));
                if (!window.Notification) {
                    Util.tips("<span style='color:black'>温馨提示</span>", "浏览器不支持通知", 2000);
                }
                window.Notification.permission = "granted";
                if(window.Notification) {
                    if(window.Notification.permission == "granted") {
                        var notification = new Notification('你有一条新信息', {
                            body:data.content,
                            icon: "../../img/softphone/ringing.gif"
                        });
                        setTimeout(function() { notification.close(); }, 5000);
                    } else {
                        window.Notification.requestPermission();
                    }
                } else{
                    Util.tips("<span style='color:black'>温馨提示</span>",data.content, 2000);
                }
            });


            // 绑定链接断开事件
            SocketIOInit.socket.on('disconnect', function () {
                console.log("[ncs]disconnect success");

            });
            SocketIOInit.socket.on('reconnect_failed', function () {
                console.log("[ncs]reconnect_failed success");

            });

            // SocketIOInit.socket.on('reconnect', function () {
            //     console.log("[ncs]reconnect...");
            // });

            SocketIOInit.socket.on('onPing', function (data) {
                console.log("[ncs]onPing"+JSON.stringify(data));
            });

            SocketIOInit.socket.on('srWarnInfo', function (data) {
                console.log("srWarnInfo:" + data);
                var showRemindInfo=jQuery.Event("showRemindInfo");
                showRemindInfo.userId=data.receiver;
                showRemindInfo.content=data.content;
                showRemindInfo.msgId=data.msgId;
                $(document).triggerHandler(showRemindInfo);
            });
        },





    };

    return SocketIOInit;

});
