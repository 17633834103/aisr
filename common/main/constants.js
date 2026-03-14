/**
 * 注意----这个文件前端不用了，可以删除了！！！！！！！！！！！！！在js/main/constants.js------
 * 前台界面的常量定义
 */
define(function () {

    return {
        //url
        // CONTEXT: "http://10.21.19.32:18089/ucfront/",
        CONTEXT: "/cs_sr_new/sr/",
        // PAGETEXT: "http://localhost:8080/cs_sr_new/sr/",
        PAGE_LOGIN: "http://10.21.19.15:18081/sso/oauth/login",
        PAGE_ISLOGIN: "http://203.57.226.107:9990/cqkbmanage/isLognIn",
        findServReqType:"servReqTypeManage/findServReqType",
        saveServReqType:"servReqTypeManage/saveServReqType",
        // PAGETEXT_PATH:"/cs_sr_new/sr/",
        PAGETEXT_PATH:"/ucfront/wo/html/detailNew.html",
        PAGETEXT_PATH_ACCEPT:"/ucfront/wo/html/acceptNew.html",

        //返回编码状态
        REQ_CODE_SUCCESS: "1",
        REQ_CODE_FAIL:"2",
        //有效标记
        VALID_FLAG_YES:1,
        VALID_FLAG_NO:0,
        //操作完成关闭页面等待时间
        HANDLED_CLOSE_TIME:1000,
        //工单附件类型
        FILE_ATTACHMENT_TYPE:{
            'application/pdf':'pdf',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':'xlsx',
            'text/plain':'txt',
            'application/vnd.ms-excel':'xls',
            'aplication/zip':'zip',
            'application/msword':'doc',
            'image/gif':'gif',
            'image/jpeg':'jpeg',
            'audio/mp4':'mp4',
            'video/mp4':'mp4',
            'audio/mpeg':'mp3',
            'image/png':'png',
            'application/vnd.ms-powerpoint':'ppt',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation':'pptx',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document':'docx'
        },
        //工单附件大小
        FILE_ATTACHMENT_MAX_SIZE:31457280,
        //工单标识图标大小限制
        WORKFM_FLAG_ICO_MAX_SIZE:20480,
        //工单每次上传附件个数
        FILE_ATTACHMENT_MAX_PERUP:5,
        //常用语模板类型编码
        COMLAN_TMPLTTYPE_CD:'3',
        //工单手动激活每次最多操作数量
        MANUAL_ACTVT_COUNT:5,
        //最大并发任务量
        CONCRR_TSK_MAX :5,
        //工单操作类型
        OP_TYPE_CD:{
        	OP_TYPE_CD_CREATE:"1", //工单创建
        	OP_TYPE_CD_CLAIM:"2", //认领
        	OP_TYPE_CD_FORCE_CLAIM:"3", //强制认领
        	OP_TYPE_CD_SEND:"4", //工单派转
        	OP_TYPE_CD_RETURN:"5", // 返单操作
        	OP_TYPE_CD_BACK:"6", // 退回工单
        	OP_TYPE_CD_CONSIGN:"7", //工单委托
        	OP_TYPE_CD_FINISHED:"8", //结束
        	OP_TYPE_CD_REMINDER:"9", //催单
        	OP_TYPE_CD_ARCHIVE:"10", //工单归档
        	OP_TYPE_CD_DESTROY:"11", //销毁
        	OP_TYPE_CD_SLEEP:"12", //工单休眠
        	OP_TYPE_CD_AWAKE:"13", //工单激活
        	OP_TYPE_CD_AUTO_ACTIVITY:"14", //自动激活
        	OP_TYPE_CD_AUTO_RESIGN:"15", //自动分单
        	OP_TYPE_CD_MODIFY_SR:"16", //修改工单基本信息
        	OP_TYPE_CD_REHANDLE:"17", //再处理
        	OP_TYPE_CD_REPLAY_INNER:"18", //内部回复
        	OP_TYPE_CD_REPLAY_OUTTER:"19", //回复外部
        	OP_TYPE_CD_REPLAY_MOVE:"20", //外部回复工单流转
        	OP_TYPE_CD_MSG_SEND:"21", //短信下发
        	OP_TYPE_CD_PLAYING:"22", //放音操作
        	OP_TYPE_CD_CALL_OUT:"23", //外呼用户
            OP_TYPE_CD_RELEASE:"27", //工单释放
            OP_TYPE_CD_ADDITIONAL:"28" ,//工单追加
            OP_TYPE_CD_DISTRIBUTESR:"29", //工单指派
            OP_TYPE_CD_BACK_OUTTER:"30", //退单外部
        },
        //权限编码
        OP_AUTHORITY_CODE:{
            OP_AUTHORITY_CODE_CREATE:"100001",//工单创建
            OP_AUTHORITY_CODE_CLAIM:"100002",//认领
            OP_AUTHORITY_CODE_FORCE_CLAIM:"100003",//强制认领
            OP_AUTHORITY_CODE_SEND:"100004",//工单派转
            OP_AUTHORITY_CODE_RETURN:"100005",// 返单操作
            OP_AUTHORITY_CODE_BACK:"100006",// 退回工单
            OP_AUTHORITY_CODE_CONSIGN:"100007",//工单委托
            OP_AUTHORITY_CODE_FINISHED:"100008",//结束
            OP_AUTHORITY_CODE_REMINDER:"100009",//催单
            OP_AUTHORITY_CODE_ARCHIVE:"100010",//工单归档
            OP_AUTHORITY_CODE_DESTROY:"100011",//销毁
            OP_AUTHORITY_CODE_SLEEP:"100012",//工单休眠
            OP_AUTHORITY_CODE_AWAKE:"100013",//工单激活
            OP_AUTHORITY_CODE_AUTO_ACTIVITY:"100014",//自动激活
            OP_AUTHORITY_CODE_AUTO_RESIGN:"100015",//自动分单
            OP_AUTHORITY_CODE_MODIFY_SR:"100016",//修改工单基本信息
            OP_AUTHORITY_CODE_REHANDLE:"100017",//再处理
            OP_AUTHORITY_CODE_REPLAY_INNER:"100018",//内部回复
            OP_AUTHORITY_CODE_REPLAY_OUTTER:"100019",//外部回复
            OP_AUTHORITY_CODE_REPLAY_MOVE:"100020",//外部回复工单流转
            OP_AUTHORITY_CODE_MSG_SEND:"100021",//短信下发
            OP_AUTHORITY_CODE_PLAYING:"100022",//放音操作
            OP_AUTHORITY_CODE_CALL_OUT:"100023",//外呼用户
            OP_AUTHORITY_CODE_REPLAY_CLIENT:"100024",//客户回复
            OP_AUTHORITY_CODE_EVALUATE_CLIENT:"100025"//客户评价
        },
        //预警用途
        FOREWARN_USE_TYPE_CD:{
            ACCEPT_FOREWARN:"10001",//立单预警
            REMINDER_FOREWARN:"10002",//催单预警
            NOTIFY_FOREWARN:"10003"
        },
        // 外系统标识
        OUTER_WK_TYPE: {
            OUT: '1', //外系统工单
            INNER: '0', // 内系统
        },
        //外部工单类型状态
        OUTER_WK_STATUS: {
            INTERACT: 0, // 未与外系统交互
            IN_SEND: 1, // 内系统派发外系统
            IN_REJECTED: 2, // 内系统退回外系统
            IN_WITHDREW: 3, // 内系统撤回外系统
            IN_REPLY: 4, // 内系统回复外系统
            IN_ARCHIVED: 5, // 内系统归档外系统
            IN_REHANDLING: 6, // 内系统重新处理外系统
            IN_SEARCH: 7, // 内系统查询外系统
            OUT_SEND: 11, // 外系统派发内系统
            OUT_WITHDREW: 12, //  外系统撤回内系统
            OUT_REJECTED: 13, //  外系统退回内系统  代表外系统已回复
            OUT_REPLY: 14, //  外系统回复内系统
            OUT_ARCHIVED: 15, //  外系统归档内系统
            OUT_REHANDLING: 16, // 外系统重新处理内系统
            OUT_MID: 17, // 外系统中途意见内系统
        },
        // 工单状态
        WK_STATUS: {
            SAVE: 0, // 立单保存
            END: 2, // 结束
            NO_ACCEPT: 3, // 未受理
            ACCEPT: 4, // 受理中
            SLEEP: 5, // 休眠
            OUT_SLEEP: 7,  // 外派休眠中
        }
    }
});