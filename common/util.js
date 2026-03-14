/**
 * 全局公用模块
 */
define(['constants','util', 'page-util', 'ajax', 'underscore', "jquery","./formUtils","@/common/getCfg", "lodash","./loading", "easyui-core","easyui",], function (constants,Util, PageUtil, ajax, underscore, $, formUtils,getCacheCfg, _, loading) {
    var Utils = {
        constants: constants,
        ajax: ajax,
        PageUtil: PageUtil,
        underscore: underscore,
        tips: tips,
        createTab: createTab,
        getUserInfo: getUserInfo,
        getPermission: getPermission,
        arrayToMap: arrayToMap,
        listBoxs: listBoxs,
        showFileSize:showFileSize,
        openMenu:openMenu,
        closeMenuByUrl:closeMenuByUrl,
        closeMenuByNameAndId:closeMenuByNameAndId,
        closeThisMenu:closeThisMenu,
        closeMenuByWrkfmShowSwftno:closeMenuByWrkfmShowSwftno,
        closeThisMenuByUrl:closeThisMenuByUrl,
        showIcon:showIcon,
        show:show,
        getUrlParams: getUrlParams,
        renameTreeField: renameTreeField,
        loading: loading,
        formatter: function (value) {
            value = value || '';
            return "<span title='" + value + "'>" + value + "</span>";
        },
        promisefy: promisefy,
        openDialog: openDialog,
        transformData: transformData

    }
    Utils.formUtil = formUtils(Utils);
    Utils.getCacheCfg = getCacheCfg(Utils)

    return Utils;
    function getUrlParams() {
        var param = {};
        var url = decodeURI(window.location.href);
        var paramStr = url.substring(url.indexOf("?") + 1, url.length);
        if(url.indexOf("?") != -1 && !_.isEmpty(paramStr)) {
            var paramArr = paramStr.split("&");
            for (var i = 0; i < paramArr.length; i++) {
                var str = paramArr[i];
                var arr = str.split("=");
                param[arr[0]] = arr.length > 1 ? arr[1] : "";
            }
        }
        return param;
    }
    function promisefy(cb) {
        var dfd = new $.Deferred();

        function resolve(res) {
            dfd.resolve(res);
        }

        function reject(err) {
            dfd.reject(err);
        }

        cb(resolve, reject);

        return dfd.promise();
    }
    //提示框
    function tips(title, msg, timeout) {
        if(_.isEmpty(timeout)){
            timeout = constants.HANDLED_CLOSE_TIME;
        }
        $.messager.alert({
            title: title,
            msg: msg,
            timeout: timeout,
            style: {}
        });
    }
    //提示框
    function show(title, msg, timeout) {
        if(_.isEmpty(timeout)){
            timeout = constants.HANDLED_CLOSE_TIME;
        }
        $.messager.show({
            title: title,
            msg: msg,
            timeout: timeout,
            style: {}
        });
    }

    //弹出框
    function createTab(id, title, fileName, params, width, height) {
        var showId = "#" + id;
        $(showId).show().window({
            width: width,
            height: height,
            modal: true,
            maximizable: false,
            minimizable: false,
            title: title
        });

        require([fileName], function (configDemoAdd) {
            // params 参数类型格式
            // {
            //     "operateType": "add"
            // }
            configDemoAdd.initialize(params);
        });
    }

    /**
     * 获取用户登录功能权限
     * @param {string} value 如果不传，返回全部权限， 否则判断是否拥有该权限
     * @returns Boolean  |  Array
     * elementCode: "000005003001001"
        elementName: "被质检员查询"
        elementUrl: "qmResultManage-inspectorQuery"
        entityId: "2202191511470000001"
        menuFlag: "0"
        moduleId: "005"
        permitId: "2204071137100002008"
        permitType: "2"
        superElementCode: "000005003001"
        tenantId: "1"
     */
    function getPermission (value) {
        var permissions = [];
        try {
            permissions = JSON.parse(sessionStorage.getItem("permissions"));
        } catch(e) {

        }
        if(!value) {
            return permissions;
        }
        let flag = false;
        if(permissions && permissions.length) {
            var target = _.filter(permissions, function(item) {
                return item.elementUrl === value;
            });
            if(target && target.length) {
                flag = true;
            }
        }
        return flag;
    }

    //获取用户登录信息
    function getUserInfo() {
        var userInfo = {};
        var token = getToken();
        var cacheUserInfo = JSON.parse(sessionStorage.getItem("userInfo"));
        if(!_.isEmpty(cacheUserInfo)){
            userInfo = {
               // token: token.access_token,
                staffId: cacheUserInfo.staffId,
                provCode: '00030000', // 码表省份目前传固定值
                proviceId: cacheUserInfo.proviceId,
                orgBrnchId: cacheUserInfo.orgaId,
                staffName: cacheUserInfo.staffName,
                tenantId:cacheUserInfo.tenantId
            };
        }else {
            $.ajax({
                url: constants.CONTEXT.concat('staffGroup/getStaffInfo'),
                dataType: 'json',
                type: "POST",
                async:false,
                data:{
                    staffId:token.staff_id
                },
                success: function (data) {
                    if(data.rsp.rspCode == '1'){
                        userInfo = {
                            token: token.access_token,
                            staffId: token.staff_id,
                            provCode: '00030000',  // 码表省份目前传固定值
                            proviceId: data.rsp.data.proviceId,
                            orgBrnchId: data.rsp.data.orgBrnchId,
                            staffName: data.rsp.data.staffName
                        };
                    }else{
                        jumpToLogin();
                        // userInfo = {//todo:临时添加写死参数
                        //     token: token.access_token,
                        //     provCode: "00030000",
                        //     orgBrnchId: "00030000"
                        // };
                    }
                },
                error: function () {
                    jumpToLogin();
                    // userInfo = {//todo:临时添加写死参数
                    //     token: token.access_token,
                    //     provCode: "00030000",
                    //     orgBrnchId: "00030000"
                    // };
                }
            });
        }


        return userInfo;
    }

    function getToken(){
        var tokenInfo;
        var arr,reg = new RegExp("(^| )" + "tokenInfo" + "=([^;]*)(;|$)");
        if(arr = (document.cookie || window.top.document.cookie).match(reg)){
            tokenInfo = unescape(arr[2]);
        }
        var token = '';
        if(typeof tokenInfo == 'undefined'){
            jumpToLogin();
        }else{
            token = JSON.parse(tokenInfo);
        }
        // token={
        //     access_token:"f95ba403-6e34-4753-9d34-781b548161e2",
        //     staff_id:"js1001"
        // }
        return token;
    }

    //跳转到登录页
    function jumpToLogin(){
        // TODO: 临时注视跳转单点登录
        // top.location.href = constants.PAGE_LOGIN;
        // throw "用户未登录";
    }

    //操作标签页
    function operMenu(url, menuName, menuId){
        var operParam = {
            "url":url,
            "menuName":menuName,
            "menuId":menuId
        };
        top.postMessage(operParam, '*');
    }

    //打开标签页
    function openMenu(url, menuName, menuId){
        // operMenu(url, menuName, menuId);
        // window.open(url);
        var a ="<a class='level1-a sonnavlink J_menuItem' href='" + url + "'>" + menuName + "</a>";
        if(parent.tab){
            parent.tab.openMenu(a)
        }else{
            window.open(url)
        }
    }

    //关闭指定url标签页
    function closeMenuByUrl(url){
        // operMenu(url, null, null);
        var b="<a class='J_menuTab' data-id='" + url + "' data-title='' data-type='menu'><i class='icon icon-times-circle'></i></a>";
        parent.tab.closeMenu(b);
    }

    //关闭指定name和id标签页
    function closeMenuByNameAndId(menuName, menuId){
        // operMenu(null, menuName, menuId);
        var tabs = $(".J_menuTab");
        if(tabs){
            for(var i=0;i<tabs.length;i++){
                if(tabs[i].getAttribute("data-title") == menuName){
                    var url = tabs[i].getAttribute("data-id");
                    closeMenuByUrl(url);
                    break;
                }
            }
        }
    }

    //关闭指定工单号详情页
    function closeMenuByWrkfmShowSwftno(wrkfmShowSwftno){
        closeMenuByNameAndId(wrkfmShowSwftno,wrkfmShowSwftno);
    }

    //关闭当前页面
    function closeThisMenu(time){
        var url = decodeURI(window.location.pathname);
        setTimeout(function(){
            closeMenuByUrl(url);
        },time);
    }
    //通过url关闭当前页面
    function closeThisMenuByUrl(url,time){
        setTimeout(function(){
            closeMenuByUrl(url);
        },time);
    }

    /**
     * 在表格中显示工单图标
     * @param dataGridDom
     * @param provCode
     * @param wrkfmIdIndex
     * @param iconIndex
     */
    function showIcon(dataGridDom, provCode, wrkfmIdIndex, iconIndex){
        var wrkfmList = dataGridDom.datagrid("getData").rows;
        var wrkfmIdList = [];
        for(var i = 0; i < wrkfmList.length; i++){
            wrkfmIdList[i] = wrkfmList[i][wrkfmIdIndex];
        }
        var param = {
            provCode:provCode,
            wrkfmIdList:wrkfmIdList
        }
        $.ajax({
            url: constants.CONTEXT.concat("problemSynthesis/showIcon"),
            type: "POST",
            data: JSON.stringify(param),
            contentType: 'application/json;charset=utf-8',
            async:true,
            dataType: "json",
            success: function (data) {
                if(data.status == "0000"){
                    for(var i = 0;i<wrkfmIdList.length;i++){
                        var wrkfmId = wrkfmList[i][wrkfmIdIndex];
                        var iconList = data.rsp.data[wrkfmId];
                        if(!iconList || iconList.length <= 0){
                            continue;
                        }
                        dataGridDom.datagrid('getRows')[i][iconIndex] = iconList;
                        dataGridDom.datagrid('refreshRow', i);
                    }
                    // for(var wrkfmId in data.rsp.data) {
                    //     var iconList = data.rsp.data[wrkfmId];
                    //     if(!iconList || iconList.length < 0){
                    //         continue;
                    //     }
                    //     var rowIndex = dataGridDom.datagrid('getRowIndex', wrkfmId);//id是关键字值
                    //     if(rowIndex < 0){
                    //         continue;
                    //     }
                    //     dataGridDom.datagrid('getRows')[rowIndex][iconIndex] = iconList;
                    //     dataGridDom.datagrid('refreshRow', rowIndex);
                    // }
                }
            }
        });
    }

    //将数组转化为map
    function arrayToMap(arrs) {
        var map = {};
        for (var index in arrs) {
            map[arrs[index].name] = arrs[index].value;
        }
        return map;
    }

    //获取文件大小展示值
    function showFileSize(size){
        var unit = "字节";
        if(size > 1024){
            size /= 1024;
            var unit = "KB";
        }
        if(size > 1024){
            size /= 1024;
            var unit = "MB";
        }
        if(size > 1024){
            size /= 1024;
            var unit = "GB";
        }
        return size.toFixed(2) + unit;
    }

    //初始化 下拉框
    function listBoxs(names, codeTypeCds, $page, provCode, config) {
        config = config||{};
        for (var index in names) {
            var name = "input[name='" + names[index] + "']";
            var codeTypeCd = codeTypeCds[index];
            var finalConfig = Object.assign({},{
                valueField: 'codeValue',
                textField: 'codeName',
                panelHeight: 'auto',
                editable: false,
                panelMaxHeight:"200px",
                missingMessage: '请选择',
                loader: function (param, success, error) {
                    param = {
                        codeTypeCd: codeTypeCd,
                        provCode: provCode
                    }
                    $.ajax({
                        url: constants.CONTEXT.concat('cfgCode/cfgCodeSelect'),
                        dataType: 'json',
                        type: "POST",
                        data: param,
                        success: function (data) {
                            data.rsp.data.unshift({
                                'bizCode': '',
                                'codeNm': '-请选择-'
                            });
                            var items = $.map(data.rsp.data, function (item, index) {
                                return {
                                    codeValue: item["bizCode"],
                                    codeName: item["codeNm"]
                                };
                            });
                            success(items);
                        },
                        error: function () {
                            error.apply(this, arguments);
                        }
                    });
                },
                onLoadSuccess: function (data) {
                }
            },  config)
            $page.find(name).combobox(finalConfig);
        }
    }
    // 重命名树形结构
    function renameTreeField (data, configs) {
        if (!data) {
            // !data.length
            return;
        }
        var childrenName = _.get(configs, 'childrenName', 'children');
        var retainOther = _.get(configs, 'retainOther', false);
        var nameMap = _.get(configs, 'nameMap', {
            id: "value",
            name: "label",
            children: "children",
        });


        var out = _.map(data, function (v){
                if (!v) {
                    return;
                }

                const newObject = {};

                if (retainOther) {
                    _.forEach(_.keys(v), function(key) {
                        newObject[key] = v[key];
                    });
                }

                _.forEach(_.keys(nameMap), function(key) {
                    if (!Object.hasOwnProperty.call(v, key)) {
                        v[key] = false;
                    }
                });

                _.forEach(_.keys(v), function(key) {
                    if (nameMap[key]) {
                        if (typeof nameMap[key] === "function") {
                            let temp = nameMap[key](newObject[key]);
                            if (typeof temp.key === "string") {
                                newObject[temp.key] = temp.value;
                            } else if (_.isArray(temp.key)) {
                                temp.key.forEach(
                                    (key) => (newObject[key] = temp.value)
                                );
                            } else if (typeof temp.key === "object") {
                                _.forEach(_.keys(temp.key), function(key) {
                                    newObject[key] = temp.key[key];
                                });
                            }
                        } else {
                            newObject[nameMap[key]] = v[key];
                        }
                    }
                })

                if (newObject[childrenName] && newObject[childrenName].length) {
                    newObject[
                        childrenName
                    ] = renameTreeField(newObject[childrenName], {
                        childrenName,
                        retainOther,
                        nameMap,
                    });
                } else {
                    delete newObject[childrenName];
                }

                return newObject;
            });
        return _.filter(out, function(v) {
            return v;
        })
    };
    /**
     * 打开弹窗
     * @param {object} options window的配置
     * @returns jqueryDom
     */
    function openDialog(options) {
        var key = new Date().getTime().toString();
        var $wrapper = $("<div style='overflow: auto;'></div>").attr('id', key).appendTo($('body'));
        var defaultConfig = {
            width:600,
            height:400,
            modal:true,
        }
        var config = Object.assign({}, defaultConfig, options||{});
        var closeFn = config.onClose;
        config.onClose = function() {
            $wrapper.window('destroy');
            closeFn && closeFn();
        }
        $wrapper.window(config);

        return $wrapper;
    }

    function transformData(data) {
        if (!Array.isArray(data)) {
            return []
        }

        function transformNode(node) {
            let transformedNode = {
                id: node.bizCode,
                text: node.codeNm
            }

            if (node.childrens) {
                transformedNode.children = node.childrens.map(transformNode)
            }

            return transformedNode
        }

        return data.map(transformNode)
    }
});
