/*
* 引用路径
*/
var requirePath = {
    // Lib
    "jquery": "../../../../../../ucfront/common/jquery/jquery-1.11.3.min",
    "easyui-core": "../common/easyui/jquery.easyui.min",
    "easyui": "../common/easyui/locale/easyui-lang-zh_CN",
    "bootstrap": "../common/bootstrap/bootstrap.min",
    "metisMenu": "../common/metisMenu/jquery.metisMenu",

    "ztreeCheck": "../common/ztree/js/jquery.ztree.excheck.min",
    "ztreeExhide": "../common/ztree/js/jquery.ztree.exhide.min",

    "bootstrap-select": "../common/bootstrap-select/bootstrap-select.min",
    "bootstrap-select-zh-CN": "../common/bootstrap-select/defaults-zh_CN.min",
    "bootstrap-table": "../common/bootstrap-table/bootstrap-table.min",
    "bootstrap-table-zh-CN": "../common/bootstrap-table/locale/bootstrap-table-zh-CN.min",
    "lay-date": "../common/laydate/laydate",

    "slimscroll": "../common/slimscroll/jquery.slimscroll.min",
    "contabs": "../common/contabs/contabs.min",
    'text': '../common/require/text',

    "jplayer": "../common/jplayer/jquery.jplayer.min",

    "videojs": "../common/videojs/video.min",
    "videojs-ie8": "../common/videojs/ie8/videojs-ie8.min",

    "rating": "../common/rating/jquery.barrating",
    "ckeditor": "../common/ckeditor/ckeditor",

    "umeditor": "../common/umeditor/lang/zh-cn/zh-cn",
    "umeditor-core": "../common/umeditor/umeditor",

    'ajax': 'common/ajax_amd',
    'encrypt': 'common/encrypt',
    "page-util": "common/page-util",
    "util": "common/util",
    "transfer": "common/common-transfer",
    "ajaxUtils":"/ucfront/wo/common/ajaxUtils",
    // "commonAjax":"../../../component/utilsTemp/commonAjax",
    // "json": "../../js/lib/json2/1.0.0/json2",

    /* component */
    "loading": "../common/loading/loading",

    "dialog": "../common/component/js/base/dialog",
    "tab": "../common/component/js/base/tab",
    "tree": "../common/component/js/base/tree",
    "grid": "../common/component/js/base/grid",
    "select": "../common/component/js/base/select",
    "date": "../common/component/js/base/datechooser",
    "textinput": "../common/component/js/base/textinput",
    "pagination": "../common/component/js/base/pagination",
    "swapgrid": "../common/component/js/customization/swapgrid",
    "magictree": "../common/component/js/customization/magictree",
    "paradeground": "../common/component/js/customization/paradeground",
    /* handlebar */
    'hdb': '../common/handlebars/handlebars',
    'hdbr': '../common/handlebars/handlebars.runtime',
    /* component */
    /*zTree*/
    "ztree-core": "../common/ztree/js/jquery.ztree.core",
    "ztree-exedit": "../common/ztree/js/jquery.ztree.exedit",
    /*zTree*/
    /*easyui*/
    "tabs":"../common/easyui/src/jquery.tabs",
    /*easyui*/
    /*echarts*/
    "echarts":"../common/echarts/echarts.min",
    "ajaxUtilsTemp": "../common/echarts/ajaxUtilsTemp",
    /*echarts*/
    /* highcharts */
    "highcharts": "../common/highcharts/highcharts",
    "exporting": "../common/highcharts/modules/exporting",
    /* highcharts */
    "ZeroClipboard": "../common/uedit/third-party/zeroclipboard/ZeroClipboard.min",
    "underscore": "../../../../../../ucfront/common/underscore/underscore",
    "jquery.fileupload": "../common/jQuery-File-Upload/js/jquery.fileupload",
    "jquery.ui.widget": "../common/jQuery-File-Upload/js/vendor/jquery.ui.widget",

    // 业务模块 开始
    "constants": "js/main/constants",
    "configDemo": "js/manage/configDemo",
    "serviceReqTypeManage": "js/common/serviceReqTypeManage",
    "serviceReqTypeManageLog": "js/common/serviceReqTypeManageLog",
    "commSrvReqTypeChoice": "js/common/commSrvReqTypeChoice",
    "historyProProc": "js/basesr/detail/historyProProc",
    "workGrpChoice": "js/common/workGrpChoice",
    // "sendGrpChoice": "js/basesr/handle/sendGrpChoice",
    "staffChoice": "js/common/staffChoice",
    "entrustSelect": "js/common/entrustSelect",
    "forceClaim":"js/common/forceClaim",
    "claim":"js/basesr/handle/claim",
    "release":"js/basesr/handle/release",
    "sleep":"js/basesr/handle/sleep",
    "destruction":"js/common/destruction",
    "reminder":"js/basesr/handle/reminder",
    "catalogTemplateInteractive": "js/manage/catalogTemplateInteractive",
    "kmAuditManageAdd": "js/manage/kmAuditManageAdd",
    "catalogTreeManage": "js/manage/catalogTreeManage",
    // "templateManage": "js/manage/templateManage",
    // "configAtomAdd": "js/manage/configAtomAdd",
    "recycledRestore": "js/manage/recycledRestore",
    "getApprovedLocus": "js/manage/getApprovedLocus",
    "knowledgePath": "js/manage/knowledgePath",
    "multiMediaInfoManage": "js/manage/multiMediaInfoManage",
    "multiMediaInteractive": "js/manage/multiMediaInteractive",
    "multiMediaConfigAdd": "js/manage/multiMediaConfigAdd",
    "interactive": "js/manage/interactive",
    "configTabs":"js/manage/configTabs",
    "messagerDemo": "js/manage/messagerDemo",
    "uploadDemo": "js/manage/uploadDemo",
    "queryDemo": "js/manage/queryDemo",
    "configDemoAdd":"js/manage/configDemoAdd",
    "detailTrajectory":"js/basesr/detail/detailTrajectory",
    "addDynamicElems": "js/common/addDynamicElems",
    "dynamicElemsCon": "js/common/dynamicElemsCon",
    "additional":"js/basesr/handle/additional",
    "distributeSr":"js/basesr/handle/distributeSr",
    "recordDetail":"js/basesr/query/problemSynthesisQuery/recordDetail",

    /* request */
    "request": "../../../../../../ucfront/component/utilsTemp/address"

};

// window.addEventListener("mousewheel", function (e) {
//     if (e.deltaY === 1) {
//         e.preventDefault();
//     }
// });

window._Config_ = {
    date: new Date()
};


/**
 * 避免data-main指定的js来自缓存
 */
var require = {
    urlArgs: "bust=" + new Date().getDate(),
    baseUrl: "/ucfront/wo/",
    paths: requirePath,
    waitSeconds: 0,
    map: {
        "*": {style: "../common/require/css"}
    },
    shim: {
        bootstrap: {
            deps: ["jquery"],
            exports: "bootstrap"
        },
        "bootstrap-table": {
            deps: ["jquery"],
            exports: "bootstrap-table"
        },
        "bootstrap-table-zh-CN": {
            deps: ["jquery"],
            exports: "bootstrap-table-zh-CN"
        },
        "bootstrap-select": {
            deps: ["jquery", "bootstrap"],
            exports: "bootstrap-select"
        },
        "bootstrap-select-zh-CN": {
            deps: ["jquery", "bootstrap"],
            exports: "bootstrap-select-zh-CN"
        },
        "lay-date": {
            deps: ["jquery"],
            exports: "lay-date"
        },
        "easyui-core": {
            deps: ["jquery"],
            exports: "easyui-core"
        },
        "easyui": {
            deps: ["easyui-core"],
            exports: "easyui"
        },
        "ztree-core": {
            deps: ["jquery"],
            exports: "ztree-core"
        },
        "ztree-exedit": {
            deps: ["ztree-core"],
            exports: "ztree"
        },
        "videojs": {
            deps: ["jquery"],
            exports: "videojs-ie8"
        },
        "rating": {
            deps: ["jquery"],
            exports: "rating"
        },
        "umeditor-core": {
            deps: [
                "../common/umeditor/third-party/jquery.min"
            ],
            exports: "umeditor-core"
        },

        "umeditor": {
            deps: [
                "../common/umeditor/third-party/jquery.min",
                "../common/umeditor/umeditor.config",
                "umeditor-core"

            ],
            exports: "umeditor"
        },

        "hdb": {exports: ["Handlebars"]},
        "hdbHelper": {deps: ["hdb"]}

    }
};