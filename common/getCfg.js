define([
    'jquery',
    'lodash',
    "ajaxUtils"
], function($, _,ajaxUtils) {
    var Util;
    var userInfo = {};
    var cfgCache = {};
    // 可以放到session中，再说吧
    if(window.cfgCache) {
        cfgCache = window.cfgCache;
    }else {
        window.cfgCache = cfgCache;
    }

    function getCacheCfg(typeCd, config) {
        userInfo = Util.getUserInfo();
        return Util.promisefy(function(resolve, reject) {
            config = Object.assign({
                url: 'cfgCode/cfgCodeSelect',
                key: 'bizCode',
                label: 'codeNm',
                params: {}
            }, (config || {}));

            var params = {
                codeTypeCd: typeCd,
                provCode:userInfo.provCode
            }
            Object.assign(params, (config.params || {}));
            var key = typeCd + "_" + _.map(_.keys(params).sort(), function(k) {
                return k +"="+params[k];
            }).join('&'); // 将参数和typeCd 拼接，作为cfgCache的key

            if(cfgCache[key]) {
                resolve(cfgCache[key]);
            }else {
                ajaxUtils.commonAjax('post',Util.constants.CONTEXT.concat(config.url),params,function (data) {

                    var items = $.map(data.rsp.data, function (item, index) {
                        return {
                            codeValue: item[config.key],
                            codeName: item[config.label]
                        };
                    });
                    cfgCache[key] = items;
                    resolve(items);
                },function () {
                    Util.tips("<span style='color:black'>温馨提示</span>", "获取数据失败", 2000);
                    resolve([]);
                },'json');
            }
        })
    }
    return function(util) {
        Util = util;
        return getCacheCfg
    }
});