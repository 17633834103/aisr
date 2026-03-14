// require.config({
//     urlArgs: "date=" + _Config_.date.getDate(),
//     paths: _PATH_,
//     shim: {
//         "layer": {
//             deps: ["jquery"],
//             exports: "layer"
//         }
//     }
// });
define(['jquery'], function ($) {
    /**
     * 工具对象var contentType = "application/x-www-form-urlencoded";
     */
    var AjaxUtils = window.ajaxUtils = {
        commonAjax: function myAjax(method, url, data, successCallback,errorCallback, contentType, headers) {
            var tokenInfo;
            var arr,reg=new RegExp("(^| )"+"tokenInfo"+"=([^;]*)(;|$)"); //正则匹配
            var headers = headers || {};
            if(arr=(document.cookie || window.top.document.cookie).match(reg)){
                tokenInfo = unescape(arr[2]);
            }
            var token='';
            if(typeof tokenInfo == 'undefined'){
                token='';
            }else{
                token = JSON.parse(tokenInfo).access_token;
            }
            if(token != ''){
            $.ajax({
                headers: Object.assign({
                    Authorization: "Bearer " + token,
                }, headers),
                type: method,
                url: url,
                data: data,
                // contentType: contentType || 'application/x-www-form-urlencoded',
                async: true,
                error: function (request) {
                    if (request.status===401) {
                        if(confirm("token超时，请重新登录")){
                            // window.location.href = window.oauthLogin
                            window.top.location.href = JSON.parse(sessionStorage.getItem("cachePropertySysData"))["sso.oauth.login.url"];
                        }

                    }else{
                        // errorCallback();
                        if (errorCallback != "" && errorCallback != undefined) {
                            errorCallback();
                        } else {
                            $.messager.alert("提示","数据异常!");
                        }
                    }
                },
                success: function (result) {
                    successCallback(result);
                }
            });
        } else{
            // window.location.href = window.oauthLogin
                window.top.location.href = JSON.parse(sessionStorage.getItem("cachePropertySysData"))["sso.oauth.login.url"];

            }
        },
        commonAjaxAsync: function myAjax(method, url,async, data, successCallback,errorCallback, type) {
            var tokenInfo;
            var arr,reg=new RegExp("(^| )"+"tokenInfo"+"=([^;]*)(;|$)"); //正则匹配
            if(arr=(document.cookie || window.top.document.cookie).match(reg)){
                tokenInfo = unescape(arr[2]);
            }
            var token='';
            if(typeof tokenInfo == 'undefined'){
                token='';
            }else{
                token = JSON.parse(tokenInfo).access_token;
            }
            if(token != ''){
            $.ajax({
                headers: {
                    Authorization: "Bearer " + token,
                },
                type: method,
                url: url,
                data: data,
                async: async,
                error: function (request) {
                    if (request.status===401) {
                        if(confirm("token超时，请重新登录")){
                            // window.location.href = window.oauthLogin
                            window.top.location.href = JSON.parse(sessionStorage.getItem("cachePropertySysData"))["sso.oauth.login.url"];

                        }
                    }else{
                        // errorCallback();
                        if (errorCallback != "" && errorCallback != undefined) {
                            errorCallback();
                        } else {
                            $.messager.alert("提示","数据异常!");
                        }
                    }
                },
                success: function (result) {
                    successCallback(result);
                }
            });
        } else{
            // window.location.href = window.oauthLogin
                window.top.location.href = JSON.parse(sessionStorage.getItem("cachePropertySysData"))["sso.oauth.login.url"];

            }
        },
        commonAjaxS: function myAjax(address, successCallback,errorCallback, type) {
            var contentType = address.contentType;
            var method = address.method;
            var url = address.url;
            var data = address.data;
            var dataType = address.dataType;
            var async = address.async;
            if(address.contentType == undefined){
                contentType = "application/x-www-form-urlencoded";
            }
            var token= AjaxUtils.getToken();
            if(token != ''){
                $.ajax({
                    headers: {
                        Authorization: "Bearer " + token,
                    },
                    type: method,
                    url: url,
                    data: data,
                    contentType:contentType,
                    dataType: dataType,
                    async:async,
                    error: function (request) {
                        if (request.status===401) {
                            if(confirm("token超时，请重新登录")){
                                // window.location.href = window.oauthLogin
                                window.top.location.href = JSON.parse(sessionStorage.getItem("cachePropertySysData"))["sso.oauth.login.url"];
                            }
                        }else{
                            // errorCallback();
                            if (errorCallback != "" && errorCallback != undefined) {
                                errorCallback();
                            } else {
                                $.messager.alert("提示","数据异常!");
                            }
                        }
                    },
                    success: function (result) {
                        successCallback(result);
                    }
                });
            } else{
                // window.location.href = window.oauthLogin
                window.top.location.href = JSON.parse(sessionStorage.getItem("cachePropertySysData"))["sso.oauth.login.url"];
            }
        },
        getToken: function myAjax(method, url, data, callback, type) {
            var tokenInfo;
            var arr,reg=new RegExp("(^| )"+"tokenInfo"+"=([^;]*)(;|$)"); //正则匹配
            if(arr=(document.cookie || window.top.document.cookie).match(reg)){
                tokenInfo = unescape(arr[2]);
            }
            var token='';
            if (typeof tokenInfo == 'undefined'){
                // if (window != window.top) {
                //     window.top.location.href = window.location.href;
                // }
                // window.top.location.href=window.oauthLogin;
                // window.top.location.href="http://10.21.57.137:18081/sso/oauth/login";
                token='';
            }else{
                token = JSON.parse(tokenInfo).access_token;
            }
            return token;
        }

    };
    return AjaxUtils;
});
