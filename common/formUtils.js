// 表单一些公用配置
define([
	"lodash",
	"ajaxUtils",
	"jquery",
], function (
		_,
		ajaxUtils,
		$,
) {
	return function (Util) {
		var userInfo = Util.getUserInfo();

		var outUtils = {
			getCfg: getCfg,
			getCfgOptions: function (cfgCode, options, serviceConfig) {
				var defaultOptions = {
					loader: getCfg(cfgCode, serviceConfig),
					valueField: 'codeValue',
					textField: 'codeName',
				}
				return Object.assign(defaultOptions, options);
			},
			getArea: getArea,
			// 获取工单类型
			getWorkType: getWorkType,
			getStaff: getStaff,
			getFileList: getFileList, // 附件上传
		}
		return outUtils;

		// 返回一个获取码表数据的loader函数
		function getCfg(typeCd, config) {
			config = Object.assign({
				pushHolder: true, // 是否在第一行加入请选择
				url: 'cfgCode/cfgCodeSelect',
				key: 'bizCode',
				label: 'codeNm'
			}, (config || {}));

			return function (params, success, error) {
				Util.getCacheCfg(typeCd, config).then(function (res) {
					if (config.pushHolder) {
						success([{
							codeValue: '',
							codeName: '-请选择-'
						}].concat(res));
					} else {
						success(res);
					}
				})
			}
		}

		// 返回省市区三级联动
		function getArea(formInstance, option, areaConfig) {
			var provConfig = Object.assign({
				show: true,
				label: '客户省份',
				col: 3
			}, _.get(areaConfig, 'prov') || {})
			var cityConfig = Object.assign({
				label: '客户城市',
				show: true,
				col: 3,
				initOptions: {}
			}, _.get(areaConfig, 'city') || {})
			var distConfig = Object.assign({
				label: '客户区县',
				show: true,
				col: 3
			}, _.get(areaConfig, 'dist') || {})
			var configs = [];
			if (provConfig.show) {
				configs.push({
					id: option.provKey,
					label: provConfig.label,
					col: provConfig.col,
					type: 'select',
					changeToUpdate: option.cityKey,
					initOptions: outUtils.getCfgOptions("COMMON_CODE@CUST_BELG_PROV_CODE", Object.assign({
						// panelHeight: 200,
						required: _.get(areaConfig, "prov.required"),
						editable: true
					}, provConfig.initOptions || {}))
				})
			}
			if (cityConfig.show) {
				configs.push({
					id: option.cityKey,
					label: cityConfig.label,
					col: cityConfig.col,
					type: 'select',
					changeToUpdate: option.distKey,
					// initOptions: Util.formUtil.getCfgOptions("COMMON_CODE@CUST_BELG_PROV_CODE", {
					//     panelHeight: 200,
					// })
					initOptions: {
						required: _.get(areaConfig, "city.required"),
						editable: true,
						loader: function (dataParam, success, error) {
							var formData = formInstance && formInstance.getFormData();
							let provCode = _.result(formData, option.provKey);
							if (!provCode) return;
							var fn = getCfg(
									"COMMON_CODE@CUST_BELG_CITY_CODE_" + provCode
							);

							fn(dataParam, success, error);
						}
					}
				})
			}

			if (distConfig.show) {
				configs.push({
					id: option.distKey,
					label: distConfig.label,
					col: distConfig.col || 3,
					type: 'select',
					initOptions: {
						loader: function (dataParam, success, error) {
							var formData = formInstance && formInstance.getFormData();

							let cityCode = _.result(formData, option.cityKey);

							if (!cityCode) return;

							var fn = getCfg(
									"COMMON_CODE@CUST_BELG_DISTRICT_CODE_" + cityCode
							);

							fn(dataParam, success, error);
						}
					}
				})
			}
			return configs;
		}

		// 获取一个工单类型的表单!_!
		/**
		 * formInstance
		 * @param {object} formInstance 表单实例
		 * @param {object} config 默认配置
		 */
		function getWorkType(formInstance, config, workTypeConfig) {
			var workTypeConfig = workTypeConfig || {};
			var key = config.key || config.id || 'srvReqstTypeId'; // 工单类型对应的key
			var label = config.label || '工单类型'
			var valueKeyName = config.valueKeyName || (config.key + 'Name'); // 转义成中文后对应的字段名
			var onBeforeClose = config.onBeforeClose; // 关闭类型选择弹窗
			var defaultOptions = {
				id: key,
				valueKeyName: valueKeyName,
				label: label,
				col: 3,
				type: 'input',
				wrapperStyle: "",
				setValue: function (value, data) {
					this.textbox('setValue', value);
					this.textbox('setText', data[valueKeyName]);
				},
				getValue: function (instance, configItem) {
					var $dom = instance.$form.find('#' + key);
					return {
						[key]: $dom.textbox('getValue'),
						[valueKeyName]: $dom.textbox('getText')
					}
				},
				initOptions: {
					icons: [
						{
							iconCls: 'searchbox-button',
							handler: function (e) {
								var srvReqTypeChoiceModel;
								var selectSrvReqstType;
								var selectNodes = [];
								var $dialogWrapper = Util.openDialog({
									width: 390,
									height: 470,
									modal: true,
									title: "<span style='color:black'>请选择工单类型</span>",
									onBeforeClose: function () {
										var val = srvReqTypeChoiceModel.getVal();
										var sureClick = val.sureClick;
										if (onBeforeClose) {
											onBeforeClose(val);
										}
										if (sureClick) {
											var newForm = {
												[key]: val.srvReqstTypeIds || '',
												[valueKeyName]: val.srvReqstTypeFullNms || ''
											}
											// 选择一个工单类型后，即将更新表单值的回调
											if (config.beforeSelectedFormDataUpdate) {
												newForm = config.beforeSelectedFormDataUpdate(val)
											}
											formInstance.setFormData(newForm);
											selectSrvReqstType = val;
										}
									}
								})
								require(["commSrvReqTypeChoice"], function (srvReqTypeChoice) {
									srvReqTypeChoiceModel = srvReqTypeChoice;
									srvReqTypeChoice.initialize(Object.assign({
										selectNode: selectNodes,
										isCheckParent: "false", //设置父节点不可选
										isChoice: "false",
										isVisual: "true",
										chkStyleType: "radio",
										page: null,
										contentDom: $dialogWrapper,
										valNm: ["srvReqstTypeId", "srvReqstTypeNm", "srvReqstTypeFullNm", "workflowModel"]
									}, workTypeConfig));
								});
							}
						}
					]
				}
			}
			return _.merge({}, defaultOptions, config);
		}

		/**
		 *
		 * @param {Object} formInstance 表单实例
		 * @param {Object} config 表单项配置，该值最后会被合并到最终的表单项配置中
		 * @param {*} option 其他相关配置 {singleSelect: 1|0, }
		 * @returns
		 */
		function getStaff(formInstance, config, option) {
			option = option || {};
			var key = config.key || config.id || 'staffId'; // 对应的key
			var label = config.label || '员工选择';
			var valueKeyName = config.valueKeyName || (config.key + 'Name'); // 转义成中文后对应的字段名
			var onBeforeClose = config.onBeforeClose; // 关闭类型选择弹窗
			var defaultOptions = {
				id: key,
				valueKeyName: valueKeyName,
				label: label,
				col: 3,
				type: 'input',
				wrapperStyle: "",
				setValue: function (value, data) {
					this.textbox('setValue', value);
					this.textbox('setText', data[valueKeyName]);
				},
				getValue: function (instance, configItem) {
					var id = configItem.id;
					var $dom = instance.$form.find('#' + id);
					if (!$dom.length) {
						return {}
					}
					return {
						[key]: $dom.textbox('getValue'),
						[valueKeyName]: $dom.textbox('getText')
					}
				},
				initOptions: {
					icons: [
						{
							iconCls: 'searchbox-button',
							handler: function (e) {
								var selectModel;
								var selectSrvReqstType;
								var selectNodes = [];
								var $dialogWrapper = Util.openDialog({
									width: 950,
									height: 520,
									modal: true,
									// maximizable: false,
									// collapsible: false,
									// minimizable: false,
									title: "<span style='color:black'>请选择人员</span>",
									onBeforeClose: function () {
										var val = selectModel.getVal();
										var sureClick = val.sureClick;
										if (onBeforeClose) {
											onBeforeClose(val);
										}
										if (sureClick) {
											formInstance.setFormData({
												[key]: val.staffIds || '',
												[valueKeyName]: val.staffNames || ''
											})
											selectSrvReqstType = val;
										}
									}
								})

								require(["staffChoice"], function (staffChoice) {
									selectModel = staffChoice;
									staffChoice.initialize({
										chkStyleType: "radio", // 该配置无用了
										singleSelect: option.singleSelect,
										page: null,
										contentDom: $dialogWrapper
									});
								});
							}
						}
					]
				}
			}
			return Object.assign({}, defaultOptions, config);
		}

		// 选择文件
		function getFileList(formInstance, config, option) {
			var key = config.key || config.id || 'fileList';

			var valueKeyName = config.valueKeyName || (key + 'Name'); // 要展示的字段名

			var defaultConfig = {
				id: key,
				label: '附件上传',
				type: 'input',
				col: 12,
				setValue: function (value, data) {
					this.textbox('setValue', JSON.stringify(value));
					this.textbox('setText', data[valueKeyName]);
				},
				getValue: function (instance, configItem) {
					var id = configItem.id;
					var $dom = instance.$form.find('#' + id);
					var value = $dom.textbox('getValue');
					try {
						value = JSON.parse(value) || []
					} catch (e) {
						console.log("error:onClickButton:getValue", e, value)
					}
					return {
						[key]: value,
						[valueKeyName]: $dom.textbox('getText')
					}
				},
				initOptions: {
					buttonText: '附件上传',
					editable: false,
					onClickButton: function () {
						var fileList = formInstance.getFormData()[key]

						var fileAttachmentModel;
						var $dialogWrapper = Util.openDialog({
							width: 950,
							height: 400,
							modal: true,
							// maximizable: false,
							// collapsible: false,
							// minimizable: false,
							title: "<span style='color:black'>附件信息</span>",
							onBeforeClose: function () {
								var fileInfo = fileAttachmentModel.getFileList();
								if (fileInfo) {
									formInstance.setFormData({
										[key]: fileInfo.fileList || [],
										[valueKeyName]: fileInfo.fileNames || ''
									})
								}
							}
						})

						require(["fileAttachment"], function (fileAttachment) {
							fileAttachmentModel = fileAttachment;
							fileAttachment.initialize({
								fileList: fileList,
								contentDom: $dialogWrapper
							});
						});
					}
				}
			};
			return _.merge(defaultConfig, config)
		}
	};
});