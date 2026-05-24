(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/pattern-generator/index"],{

/***/ 45:
/*!***************************************************************************************************!*\
  !*** C:/Users/ECCOM/Documents/trae_projects/main.js?{"page":"pages%2Fpattern-generator%2Findex"} ***!
  \***************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 30);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _index = _interopRequireDefault(__webpack_require__(/*! ./pages/pattern-generator/index.vue */ 46));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_index.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 46:
/*!********************************************************************************!*\
  !*** C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.vue?vue&type=template&id=02708f70& */ 47);
/* harmony import */ var _index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./index.vue?vue&type=script&lang=js& */ 49);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./index.vue?vue&type=style&index=0&lang=scss& */ 53);
/* harmony import */ var _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 36);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["render"],
  _index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/pattern-generator/index.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 47:
/*!***************************************************************************************************************!*\
  !*** C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue?vue&type=template&id=02708f70& ***!
  \***************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./index.vue?vue&type=template&id=02708f70& */ 48);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_template_id_02708f70___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 48:
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue?vue&type=template&id=02708f70& ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.colorPalette.length
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 49:
/*!*********************************************************************************************************!*\
  !*** C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue?vue&type=script&lang=js& ***!
  \*********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./index.vue?vue&type=script&lang=js& */ 50);
/* harmony import */ var _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 50:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _slicedToArray2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/slicedToArray */ 5));
var _perlerUtils = __webpack_require__(/*! @/utils/perlerUtils */ 51);
var _colorSystemData = __webpack_require__(/*! @/utils/colorSystemData */ 52);
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }
var _default = {
  data: function data() {
    return {
      statusBarHeight: 0,
      originalImage: '',
      canvasWidth: 300,
      canvasHeight: 300,
      canvasDisplayWidth: 300,
      canvasDisplayHeight: 300,
      gridN: 50,
      colorMergeValue: 30,
      pixelationMode: _perlerUtils.PixelationMode.Average,
      colorSystem: 'MARD',
      colorSystemNames: _colorSystemData.colorSystemNames,
      colorSystemIndex: 0,
      canvas: null,
      ctx: null,
      downloadCanvas: null,
      downloadCtx: null,
      colorPalette: [],
      excludedColors: [],
      scrollLeftPosition: 0,
      showGrid: false,
      showColorNumbers: false,
      backgroundRemoved: false,
      activeFilter: 'real',
      pixelGridCache: null,
      _canvasDpr: 1,
      _canvasReady: false,
      _downloadCanvasReady: false,
      _renderState: null
    };
  },
  mounted: function mounted() {
    var systemInfo = uni.getDeviceInfo();
    this.statusBarHeight = systemInfo.statusBarHeight;
    this.initCanvasWithRetry();
    this.initDownloadCanvasWithRetry();
  },
  methods: {
    onBack: function onBack() {
      uni.navigateBack();
    },
    initCanvasWithRetry: function initCanvasWithRetry(retryCount) {
      var _this = this;
      var maxRetries = 10;
      var count = retryCount || 0;
      if (count >= maxRetries) {
        console.error('Canvas init failed after max retries');
        return;
      }
      var query = uni.createSelectorQuery().in(this);
      query.select('#pixelCanvas').fields({
        node: true,
        size: true
      }).exec(function (res) {
        if (!res || !res[0] || !res[0].node) {
          setTimeout(function () {
            return _this.initCanvasWithRetry(count + 1);
          }, 150);
          return;
        }
        var canvas = res[0].node;
        _this.canvas = canvas;
        _this.ctx = canvas.getContext('2d');
        var dpr = uni.getSystemInfoSync().pixelRatio;
        canvas.width = _this.canvasWidth * dpr;
        canvas.height = _this.canvasHeight * dpr;
        _this.ctx.scale(dpr, dpr);
        _this._canvasDpr = dpr;
        _this._canvasReady = true;
      });
    },
    initDownloadCanvasWithRetry: function initDownloadCanvasWithRetry(retryCount) {
      var _this2 = this;
      var maxRetries = 10;
      var count = retryCount || 0;
      if (count >= maxRetries) {
        console.error('Download canvas init failed after max retries');
        return;
      }
      var query = uni.createSelectorQuery().in(this);
      query.select('#downloadCanvas').fields({
        node: true,
        size: true
      }).exec(function (res) {
        if (!res || !res[0] || !res[0].node) {
          setTimeout(function () {
            return _this2.initDownloadCanvasWithRetry(count + 1);
          }, 150);
          return;
        }
        var canvas = res[0].node;
        _this2.downloadCanvas = canvas;
        _this2.downloadCtx = canvas.getContext('2d');
        _this2._downloadCanvasReady = true;
      });
    },
    ensureCanvas: function ensureCanvas(callback) {
      var _this3 = this;
      if (this._canvasReady && this.canvas && this.ctx) {
        callback();
        return;
      }
      var check = function check() {
        if (_this3._canvasReady && _this3.canvas && _this3.ctx) {
          callback();
          return;
        }
        _this3.initCanvasWithRetry();
        setTimeout(check, 200);
      };
      this.initCanvasWithRetry();
      setTimeout(check, 150);
    },
    ensureDownloadCanvas: function ensureDownloadCanvas(callback) {
      var _this4 = this;
      if (this._downloadCanvasReady && this.downloadCanvas && this.downloadCtx) {
        callback();
        return;
      }
      var check = function check() {
        if (_this4._downloadCanvasReady && _this4.downloadCanvas && _this4.downloadCtx) {
          callback();
          return;
        }
        _this4.initDownloadCanvasWithRetry();
        setTimeout(check, 200);
      };
      this.initDownloadCanvasWithRetry();
      setTimeout(check, 150);
    },
    chooseImage: function chooseImage() {
      var _this5 = this;
      uni.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: ['album', 'camera'],
        success: function success(res) {
          var tempFilePath = res.tempFilePaths[0];
          _this5.originalImage = tempFilePath;
          _this5.ensureCanvas(function () {
            _this5.processImage(tempFilePath);
          });
        },
        fail: function fail(err) {
          console.error('选择图片失败:', err);
          uni.showToast({
            title: '选择图片失败',
            icon: 'none'
          });
        }
      });
    },
    processImage: function processImage(imagePath) {
      var _this6 = this;
      this.ensureCanvas(function () {
        _this6._doProcessImage(imagePath);
      });
    },
    _doProcessImage: function _doProcessImage(imagePath) {
      var _this7 = this;
      if (!this.canvas || !this.ctx) return;
      var canvasDisplayWidth = this.canvasDisplayWidth,
        canvasDisplayHeight = this.canvasDisplayHeight,
        gridN = this.gridN,
        pixelationMode = this.pixelationMode,
        colorSystem = this.colorSystem;
      var dpr = this._canvasDpr || uni.getSystemInfoSync().pixelRatio;
      uni.getImageInfo({
        src: imagePath,
        success: function success(imgInfoRes) {
          var imgWidth = imgInfoRes.width;
          var imgHeight = imgInfoRes.height;
          var calculatedGridM = Math.round(gridN * (imgHeight / imgWidth));
          var img = _this7.canvas.createImage();
          img.src = imagePath;
          img.onload = function () {
            var offscreenCanvas = uni.createOffscreenCanvas({
              type: '2d',
              width: imgWidth,
              height: imgHeight
            });
            var offscreenCtx = offscreenCanvas.getContext('2d');
            offscreenCtx.drawImage(img, 0, 0, imgWidth, imgHeight);
            var initialPalette = (0, _colorSystemData.generatePalette)(colorSystem, _this7.colorMergeValue);
            var activePalette = initialPalette.filter(function (pColor) {
              return !_this7.excludedColors.some(function (eColor) {
                return eColor.rgb.r === pColor.rgb.r && eColor.rgb.g === pColor.rgb.g && eColor.rgb.b === pColor.rgb.b;
              });
            });
            if (activePalette.length === 0) {
              activePalette.push({
                key: 'Fallback',
                hex: '#FFFFFF',
                rgb: {
                  r: 255,
                  g: 255,
                  b: 255
                }
              });
            }
            var pixelGrid = (0, _perlerUtils.calculatePixelGrid)(offscreenCtx, imgWidth, imgHeight, gridN, calculatedGridM, activePalette, pixelationMode, '#FFFFFF');
            var BACKGROUND_COLOR_KEYS = ['A29', 'A30', 'A31', 'A52', 'A06', 'A07', 'A08', 'F42'];
            pixelGrid = (0, _perlerUtils.removeBackground)(pixelGrid, BACKGROUND_COLOR_KEYS);
            var maxDisplaySide = Math.min(canvasDisplayWidth, canvasDisplayHeight);
            var imageAspectRatio = imgWidth / imgHeight;
            var cellPxSize;
            if (imageAspectRatio > 1) {
              cellPxSize = Math.floor(maxDisplaySide / gridN);
            } else {
              cellPxSize = Math.floor(maxDisplaySide / calculatedGridM);
            }
            if (cellPxSize < 1) {
              cellPxSize = 1;
            }
            var renderContentWidth = gridN * cellPxSize;
            var renderContentHeight = calculatedGridM * cellPxSize;
            var offsetX = (maxDisplaySide - renderContentWidth) / 2;
            var offsetY = (maxDisplaySide - renderContentHeight) / 2;
            var uniqueColors = new Map();
            pixelGrid.forEach(function (row) {
              row.forEach(function (cell) {
                if (cell && cell.key !== _perlerUtils.TRANSPARENT_KEY) {
                  var colorKey = "".concat(cell.rgb.r, ",").concat(cell.rgb.g, ",").concat(cell.rgb.b);
                  if (!uniqueColors.has(colorKey)) {
                    uniqueColors.set(colorKey, {
                      rgb: cell.rgb,
                      hex: cell.color,
                      key: cell.key
                    });
                  }
                }
              });
            });
            var colorPalette = Array.from(uniqueColors.values());
            _this7.pixelGridCache = pixelGrid;
            _this7.colorPalette = colorPalette;
            _this7.canvasDisplayWidth = maxDisplaySide;
            _this7.canvasDisplayHeight = maxDisplaySide;
            _this7._renderState = {
              gridN: gridN,
              gridM: calculatedGridM,
              cellPxSize: cellPxSize,
              renderContentWidth: renderContentWidth,
              renderContentHeight: renderContentHeight,
              offsetX: offsetX,
              offsetY: offsetY,
              maxDisplaySide: maxDisplaySide,
              dpr: dpr
            };
            _this7.canvas.width = maxDisplaySide * dpr;
            _this7.canvas.height = maxDisplaySide * dpr;
            _this7.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            _this7._renderToCanvas(_this7.ctx, _this7._renderState, pixelGrid);
          };
          img.onerror = function (err) {
            console.error('图片加载失败:', err);
            uni.showToast({
              title: '图片加载失败',
              icon: 'none'
            });
          };
        },
        fail: function fail(err) {
          console.error('获取图片信息失败:', err);
          uni.showToast({
            title: '获取图片信息失败',
            icon: 'none'
          });
        }
      });
    },
    _renderToCanvas: function _renderToCanvas(ctx, renderState, pixelGrid) {
      if (!ctx || !renderState || !pixelGrid) return;
      var gridN = renderState.gridN,
        gridM = renderState.gridM,
        cellPxSize = renderState.cellPxSize,
        renderContentWidth = renderState.renderContentWidth,
        renderContentHeight = renderState.renderContentHeight,
        offsetX = renderState.offsetX,
        offsetY = renderState.offsetY,
        maxDisplaySide = renderState.maxDisplaySide;
      ctx.clearRect(0, 0, maxDisplaySide, maxDisplaySide);
      pixelGrid.forEach(function (row, y) {
        row.forEach(function (cell, x) {
          var px = offsetX + x * cellPxSize;
          var py = offsetY + y * cellPxSize;
          if (cell && cell.key !== _perlerUtils.TRANSPARENT_KEY) {
            var _cell$rgb = cell.rgb,
              r = _cell$rgb.r,
              g = _cell$rgb.g,
              b = _cell$rgb.b;
            ctx.fillStyle = "rgb(".concat(r, ",").concat(g, ",").concat(b, ")");
            ctx.fillRect(px, py, cellPxSize, cellPxSize);
          } else {
            ctx.clearRect(px, py, cellPxSize, cellPxSize);
          }
        });
      });
      if (this.showGrid) {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.lineWidth = 0.5;
        for (var i = 0; i <= gridN; i++) {
          ctx.beginPath();
          ctx.moveTo(offsetX + i * cellPxSize, offsetY);
          ctx.lineTo(offsetX + i * cellPxSize, offsetY + renderContentHeight);
          ctx.stroke();
        }
        for (var _i = 0; _i <= gridM; _i++) {
          ctx.beginPath();
          ctx.moveTo(offsetX, offsetY + _i * cellPxSize);
          ctx.lineTo(offsetX + renderContentWidth, offsetY + _i * cellPxSize);
          ctx.stroke();
        }
      }
      if (this.backgroundRemoved) {
        ctx.fillStyle = 'rgba(200, 200, 200, 0.3)';
        pixelGrid.forEach(function (row, y) {
          row.forEach(function (cell, x) {
            if (cell && cell.key === _perlerUtils.TRANSPARENT_KEY) {
              ctx.fillRect(offsetX + x * cellPxSize, offsetY + y * cellPxSize, cellPxSize, cellPxSize);
            }
          });
        });
      }
      if (this.showColorNumbers) {
        ctx.font = "".concat(Math.max(8, cellPxSize * 0.4), "px Arial");
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        pixelGrid.forEach(function (row, y) {
          row.forEach(function (cell, x) {
            if (cell && cell.key !== _perlerUtils.TRANSPARENT_KEY && cellPxSize >= 8) {
              var centerX = offsetX + x * cellPxSize + cellPxSize / 2;
              var centerY = offsetY + y * cellPxSize + cellPxSize / 2;
              var luminance = 0.299 * cell.rgb.r + 0.587 * cell.rgb.g + 0.114 * cell.rgb.b;
              ctx.fillStyle = luminance > 150 ? '#000000' : '#FFFFFF';
              ctx.fillText(cell.key, centerX, centerY);
            }
          });
        });
      }
    },
    changeGridN: function changeGridN(delta) {
      this.gridN = Math.max(10, Math.min(100, this.gridN + delta));
      if (this.originalImage) {
        this.processImage(this.originalImage);
      }
    },
    changeColorMerge: function changeColorMerge(delta) {
      this.colorMergeValue = Math.max(0, Math.min(100, this.colorMergeValue + delta));
      if (this.originalImage) {
        this.processImage(this.originalImage);
      }
    },
    onColorSystemChange: function onColorSystemChange(e) {
      var index = e.detail.value;
      this.colorSystemIndex = index;
      this.colorSystem = this.colorSystemNames[index];
      this.excludedColors = [];
      if (this.originalImage) {
        this.processImage(this.originalImage);
      }
    },
    removeColor: function removeColor(index) {
      if (!this.pixelGridCache || !this._renderState) return;
      var colorToRemove = this.colorPalette[index];
      if (!colorToRemove) return;
      var remainingColors = this.colorPalette.filter(function (_, i) {
        return i !== index;
      });
      if (remainingColors.length === 0) return;
      var replacement = remainingColors[0];
      var minDist = Infinity;
      var _iterator = _createForOfIteratorHelper(remainingColors),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var pColor = _step.value;
          var dist = (0, _perlerUtils.colorDistance)(colorToRemove.rgb, pColor.rgb);
          if (dist < minDist) {
            minDist = dist;
            replacement = pColor;
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var pixelGrid = this.pixelGridCache;
      for (var y = 0; y < pixelGrid.length; y++) {
        for (var x = 0; x < pixelGrid[y].length; x++) {
          var cell = pixelGrid[y][x];
          if (cell && cell.key !== _perlerUtils.TRANSPARENT_KEY && cell.key === colorToRemove.key) {
            pixelGrid[y][x] = {
              key: replacement.key,
              color: replacement.hex,
              rgb: {
                r: replacement.rgb.r,
                g: replacement.rgb.g,
                b: replacement.rgb.b
              }
            };
          }
        }
      }
      this.colorPalette = remainingColors;
      this.excludedColors.push(colorToRemove);
      if (this._canvasReady && this.ctx) {
        this._renderToCanvas(this.ctx, this._renderState, pixelGrid);
      }
    },
    scrollColors: function scrollColors(direction) {
      var scrollAmount = 60;
      this.scrollLeftPosition += direction * scrollAmount;
      if (this.scrollLeftPosition < 0) {
        this.scrollLeftPosition = 0;
      }
    },
    selectFilter: function selectFilter(filterName) {
      if (filterName === 'cartoon') {
        this.activeFilter = 'cartoon';
        this.pixelationMode = _perlerUtils.PixelationMode.Dominant;
        if (this.originalImage) {
          this.processImage(this.originalImage);
        }
      } else if (filterName === 'real') {
        this.activeFilter = 'real';
        this.pixelationMode = _perlerUtils.PixelationMode.Average;
        if (this.originalImage) {
          this.processImage(this.originalImage);
        }
      } else if (filterName === 'grid') {
        this.showGrid = !this.showGrid;
        if (this.pixelGridCache && this._renderState && this._canvasReady && this.ctx) {
          this._renderToCanvas(this.ctx, this._renderState, this.pixelGridCache);
        }
      } else if (filterName === 'colorkey') {
        this.showColorNumbers = !this.showColorNumbers;
        if (this.pixelGridCache && this._renderState && this._canvasReady && this.ctx) {
          this._renderToCanvas(this.ctx, this._renderState, this.pixelGridCache);
        }
      } else if (filterName === 'removebg') {
        this.backgroundRemoved = !this.backgroundRemoved;
        if (this.pixelGridCache && this._renderState && this._canvasReady && this.ctx) {
          this._renderToCanvas(this.ctx, this._renderState, this.pixelGridCache);
        }
      }
    },
    downloadImage: function downloadImage() {
      var _this8 = this;
      if (!this.pixelGridCache || !this._renderState || this.pixelGridCache.length === 0) {
        uni.showToast({
          title: '请先导入图片并等待绘制完成',
          icon: 'none'
        });
        return;
      }
      this.ensureDownloadCanvas(function () {
        _this8._doDownloadImage();
      });
    },
    _doDownloadImage: function _doDownloadImage() {
      var pixelGrid = this.pixelGridCache;
      var renderState = this._renderState;
      var gridN = renderState.gridN,
        gridM = renderState.gridM;
      var dpr = this._canvasDpr || uni.getSystemInfoSync().pixelRatio;
      var downloadCellSize = 14;
      var gridCanvasW = gridN * downloadCellSize;
      var gridCanvasH = gridM * downloadCellSize;
      var colorCounts = new Map();
      pixelGrid.forEach(function (row) {
        row.forEach(function (cell) {
          if (cell && cell.key !== _perlerUtils.TRANSPARENT_KEY) {
            colorCounts.set(cell.key, (colorCounts.get(cell.key) || 0) + 1);
          }
        });
      });
      var legendColors = [];
      var _iterator2 = _createForOfIteratorHelper(colorCounts),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _step2$value = (0, _slicedToArray2.default)(_step2.value, 2),
            key = _step2$value[0],
            count = _step2$value[1];
          var _iterator3 = _createForOfIteratorHelper(pixelGrid),
            _step3;
          try {
            for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
              var row = _step3.value;
              var found = false;
              var _iterator4 = _createForOfIteratorHelper(row),
                _step4;
              try {
                for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
                  var _cell2 = _step4.value;
                  if (_cell2 && _cell2.key === key && _cell2.key !== _perlerUtils.TRANSPARENT_KEY) {
                    legendColors.push({
                      key: key,
                      count: count,
                      rgb: {
                        r: _cell2.rgb.r,
                        g: _cell2.rgb.g,
                        b: _cell2.rgb.b
                      }
                    });
                    found = true;
                    break;
                  }
                }
              } catch (err) {
                _iterator4.e(err);
              } finally {
                _iterator4.f();
              }
              if (found) break;
            }
          } catch (err) {
            _iterator3.e(err);
          } finally {
            _iterator3.f();
          }
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      legendColors.sort(function (a, b) {
        return b.count - a.count;
      });
      var totalCount = legendColors.reduce(function (sum, c) {
        return sum + c.count;
      }, 0);
      var legendPadding = 20;
      var legendTitleHeight = 36;
      var legendItemHeight = 30;
      var swatchSize = 16;
      var legendAvailableWidth = gridCanvasW - legendPadding * 2;
      var minItemWidth = 110;
      var itemsPerRow = Math.max(1, Math.floor(legendAvailableWidth / minItemWidth));
      var legendRows = Math.ceil(legendColors.length / itemsPerRow);
      var legendHeight = legendPadding + legendTitleHeight + legendRows * legendItemHeight + legendPadding;
      var summaryHeight = 36;
      var totalCanvasH = gridCanvasH + legendHeight + summaryHeight;
      var canvas = this.downloadCanvas;
      var ctx = this.downloadCtx;
      var canvasW = gridCanvasW;
      var canvasH = totalCanvasH;
      canvas.width = canvasW * dpr;
      canvas.height = canvasH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvasW, canvasH);
      for (var y = 0; y < gridM; y++) {
        for (var x = 0; x < gridN; x++) {
          var cell = pixelGrid[y][x];
          var px = x * downloadCellSize;
          var py = y * downloadCellSize;
          if (cell && cell.key !== _perlerUtils.TRANSPARENT_KEY) {
            var _cell$rgb2 = cell.rgb,
              r = _cell$rgb2.r,
              g = _cell$rgb2.g,
              b = _cell$rgb2.b;
            ctx.fillStyle = "rgb(".concat(r, ",").concat(g, ",").concat(b, ")");
            ctx.fillRect(px, py, downloadCellSize, downloadCellSize);
          }
        }
      }
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.lineWidth = 0.5;
      for (var i = 0; i <= gridN; i++) {
        ctx.beginPath();
        ctx.moveTo(i * downloadCellSize, 0);
        ctx.lineTo(i * downloadCellSize, gridCanvasH);
        ctx.stroke();
      }
      for (var _i2 = 0; _i2 <= gridM; _i2++) {
        ctx.beginPath();
        ctx.moveTo(0, _i2 * downloadCellSize);
        ctx.lineTo(gridCanvasW, _i2 * downloadCellSize);
        ctx.stroke();
      }
      if (downloadCellSize >= 10) {
        ctx.font = "".concat(Math.max(7, downloadCellSize * 0.32), "px Arial");
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (var _y = 0; _y < gridM; _y++) {
          for (var _x = 0; _x < gridN; _x++) {
            var _cell = pixelGrid[_y][_x];
            if (_cell && _cell.key !== _perlerUtils.TRANSPARENT_KEY) {
              var cx = _x * downloadCellSize + downloadCellSize / 2;
              var cy = _y * downloadCellSize + downloadCellSize / 2;
              var luminance = 0.299 * _cell.rgb.r + 0.587 * _cell.rgb.g + 0.114 * _cell.rgb.b;
              ctx.fillStyle = luminance > 150 ? '#000000' : '#FFFFFF';
              ctx.fillText(_cell.key, cx, cy);
            }
          }
        }
      }
      ctx.fillStyle = '#333333';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      var legendStartY = gridCanvasH;
      ctx.fillText('色号说明', legendPadding, legendStartY + legendPadding);
      ctx.font = '12px Arial';
      var legendItemStartY = legendStartY + legendPadding + legendTitleHeight;
      legendColors.forEach(function (item, i) {
        var row = Math.floor(i / itemsPerRow);
        var col = i % itemsPerRow;
        var lx = legendPadding + col * minItemWidth;
        var ly = legendItemStartY + row * legendItemHeight;
        var swatchY = ly + (legendItemHeight - swatchSize) / 2;
        ctx.fillStyle = "rgb(".concat(item.rgb.r, ",").concat(item.rgb.g, ",").concat(item.rgb.b, ")");
        ctx.fillRect(lx, swatchY, swatchSize, swatchSize);
        ctx.strokeStyle = '#999999';
        ctx.lineWidth = 1;
        ctx.strokeRect(lx, swatchY, swatchSize, swatchSize);
        ctx.fillStyle = '#333333';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText("".concat(item.key, " \xD7").concat(item.count), lx + swatchSize + 6, ly + legendItemHeight / 2);
      });
      var summaryY = legendItemStartY + legendRows * legendItemHeight + 16;
      ctx.fillStyle = '#333333';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText("\u5171 ".concat(legendColors.length, " \u79CD\u989C\u8272\uFF0C\u603B\u8BA1 ").concat(totalCount, " \u9897"), legendPadding, summaryY);
      uni.canvasToTempFilePath({
        canvas: canvas,
        x: 0,
        y: 0,
        width: canvasW,
        height: canvasH,
        destWidth: canvasW * dpr,
        destHeight: canvasH * dpr,
        success: function success(res) {
          uni.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: function success() {
              uni.showToast({
                title: '图纸已保存（含色号说明）',
                icon: 'success'
              });
            },
            fail: function fail(err) {
              console.error('保存图片失败:', err);
              uni.showToast({
                title: '保存失败：' + (err.errMsg || '未知错误'),
                icon: 'none'
              });
            }
          });
        },
        fail: function fail(err) {
          console.error('生成图片失败:', err);
          uni.showToast({
            title: '生成图片失败',
            icon: 'none'
          });
        }
      }, this);
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 53:
/*!******************************************************************************************************************!*\
  !*** C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue?vue&type=style&index=0&lang=scss& ***!
  \******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--8-oneOf-1-3!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../../联软实施/手册/新建文件夹/HBuilderX.5.07.2026041006/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./index.vue?vue&type=style&index=0&lang=scss& */ 54);
/* harmony import */ var _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_8_oneOf_1_0_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_8_oneOf_1_1_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_2_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_8_oneOf_1_3_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_sass_loader_dist_cjs_js_ref_8_oneOf_1_4_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_8_oneOf_1_5_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_5_07_2026041006_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_index_vue_vue_type_style_index_0_lang_scss___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 54:
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--8-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--8-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-2!./node_modules/postcss-loader/src??ref--8-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/sass-loader/dist/cjs.js??ref--8-oneOf-1-4!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--8-oneOf-1-5!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!C:/Users/ECCOM/Documents/trae_projects/pages/pattern-generator/index.vue?vue&type=style&index=0&lang=scss& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[45,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/pattern-generator/index.js.map