import { aV as useI18n, aX as useRoute, aU as useRouter, r as ref, m as onMounted, d as watch, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, Y as createTextVNode, Z as toDisplayString, u as unref, F as Fragment, ab as renderList, Q as normalizeStyle, I as createBlock, W as resolveDynamicComponent, a9 as withModifiers, R as normalizeClass, X as createCommentVNode, j as reactive, c as computed } from "./vue-vendor-BdjcYOWI.js";
import { ar as arrow_left_default, t as check_default, D as edit_default, C as delete_default, _ as data_analysis_default, M as grid_default, aq as ElMessageBox, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { u as use, s as src_default, i as install, a as install$1, b as install$2, c as install$3, d as install$4, e as install$5, f as install$6, g as install$7 } from "./echarts-BG7hjmyV.js";
import { r as request } from "./index-Cvd6M3M0.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const getContractStatusDistribution = (params) => request.get("/statistics/status-distribution", { params });
const getContractTypeDistribution = (params) => request.get("/statistics/type-distribution", { params });
const getContractTrend = (params) => request.get("/statistics/trend", { params });
const getDepartmentStatistics = (params) => request.get("/statistics/department", { params });
const _hoisted_1 = { class: "report-designer" };
const _hoisted_2 = { class: "designer-header" };
const _hoisted_3 = { class: "header-left" };
const _hoisted_4 = { class: "header-right" };
const _hoisted_5 = { class: "designer-body" };
const _hoisted_6 = { class: "component-palette" };
const _hoisted_7 = { class: "palette-title" };
const _hoisted_8 = { class: "palette-components" };
const _hoisted_9 = ["onDragstart"];
const _hoisted_10 = { class: "item-label" };
const _hoisted_11 = { class: "palette-section" };
const _hoisted_12 = { class: "section-title" };
const _hoisted_13 = { class: "canvas-header" };
const _hoisted_14 = { class: "canvas-title" };
const _hoisted_15 = {
  key: 0,
  class: "canvas-content"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "chart-header" };
const _hoisted_18 = { class: "chart-title" };
const _hoisted_19 = { class: "chart-actions" };
const _hoisted_20 = { class: "chart-preview" };
const _hoisted_21 = {
  key: 1,
  class: "preview-empty"
};
const _hoisted_22 = {
  key: 1,
  class: "canvas-empty"
};
const _hoisted_23 = { class: "empty-hint" };
const _hoisted_24 = { class: "property-panel" };
const _hoisted_25 = { class: "panel-title" };
const _hoisted_26 = {
  key: 0,
  class: "panel-content"
};
const _hoisted_27 = {
  key: 1,
  class: "panel-content"
};
const _hoisted_28 = { class: "datasource-list" };
const _hoisted_29 = { class: "ds-name" };
const _hoisted_30 = { class: "ds-desc" };
const _hoisted_31 = { class: "preview-container" };
const _hoisted_32 = { class: "preview-header" };
const _hoisted_33 = { class: "preview-charts" };
const _sfc_main = {
  __name: "designer",
  setup(__props) {
    use([
      install,
      install$1,
      install$2,
      install$3,
      install$4,
      install$5,
      install$6,
      install$7
    ]);
    const { t, locale } = useI18n();
    const chartTypes = computed(() => [
      {
        type: "bar",
        label: t("reports.designer.chartTypes.bar"),
        color: "#409EFF",
        icon: "Grid"
      },
      {
        type: "line",
        label: t("reports.designer.chartTypes.line"),
        color: "#67C23A",
        icon: "TrendCharts"
      },
      {
        type: "pie",
        label: t("reports.designer.chartTypes.pie"),
        color: "#E6A23C",
        icon: "PieChart"
      }
    ]);
    const dataSources = computed(() => [
      {
        id: "contract_status",
        name: t("reports.designer.dataSourceNames.contractStatus"),
        description: t("reports.designer.dataSourceDesc.contractStatus"),
        fields: [
          { label: t("reports.designer.field.status"), value: "status" },
          { label: t("reports.designer.field.count"), value: "count" }
        ]
      },
      {
        id: "contract_type",
        name: t("reports.designer.dataSourceNames.contractType"),
        description: t("reports.designer.dataSourceDesc.contractType"),
        fields: [
          { label: t("reports.designer.field.type"), value: "type" },
          { label: t("reports.designer.field.count"), value: "count" }
        ]
      },
      {
        id: "contract_trend",
        name: t("reports.designer.dataSourceNames.contractTrend"),
        description: t("reports.designer.dataSourceDesc.contractTrend"),
        fields: [
          { label: t("reports.designer.field.month"), value: "month" },
          { label: t("reports.status.draft"), value: "draft" },
          { label: t("reports.status.pending"), value: "pending" },
          { label: t("reports.status.completed"), value: "completed" }
        ]
      },
      {
        id: "department_stat",
        name: t("reports.designer.dataSourceNames.departmentStat"),
        description: t("reports.designer.dataSourceDesc.departmentStat"),
        fields: [
          { label: t("reports.designer.field.department"), value: "department" },
          { label: t("reports.designer.field.count"), value: "count" }
        ]
      },
      {
        id: "contract_amount",
        name: t("reports.designer.dataSourceNames.contractAmount"),
        description: t("reports.designer.dataSourceDesc.contractAmount"),
        fields: [
          { label: t("reports.designer.field.type"), value: "type" },
          { label: t("reports.designer.field.amount"), value: "amount" }
        ]
      }
    ]);
    const route = useRoute();
    const router = useRouter();
    route.params.id || route.query.id;
    const reportName = ref(t("reports.designer.newReport"));
    const selectedDataSource = ref("");
    const chartComponents = ref([]);
    const selectedChart = ref(null);
    const canvasContainer = ref(null);
    const currentDate = computed(() => {
      return (/* @__PURE__ */ new Date()).toLocaleDateString(locale.value);
    });
    const previewVisible = ref(false);
    const editDialogVisible = ref(false);
    const editingChart = ref(null);
    const chartDataCache = reactive({});
    const getDataSourceFields = (dataSourceId) => {
      const ds = dataSources.value.find((d) => d.id === dataSourceId);
      return ds ? ds.fields : [];
    };
    const getChartTypeInfo = (type) => {
      const info = chartTypes.value.find((c) => c.type === type);
      return info || { label: t("reports.designer.unknown"), color: "#999", tagType: "info" };
    };
    onMounted(async () => {
      await loadAllChartData();
    });
    const mockChartData = computed(() => ({
      "contract_status": [
        { status: t("reports.status.completed"), count: 89 },
        { status: t("reports.status.pending"), count: 23 },
        { status: t("reports.status.reviewing"), count: 15 },
        { status: t("reports.status.draft"), count: 18 },
        { status: t("reports.status.rejected"), count: 11 }
      ],
      "contract_type": [
        { type: t("reports.type.purchase"), count: 45 },
        { type: t("reports.type.service"), count: 52 },
        { type: t("reports.type.rent"), count: 28 },
        { type: t("reports.type.labor"), count: 20 },
        { type: t("reports.type.other"), count: 11 }
      ],
      "contract_trend": [
        { month: t("reports.chart.months.m8"), draft: 5, pending: 8, completed: 15 },
        { month: t("reports.chart.months.m9"), draft: 3, pending: 12, completed: 18 },
        { month: t("reports.chart.months.m10"), draft: 8, pending: 6, completed: 22 },
        { month: t("reports.chart.months.m11"), draft: 4, pending: 10, completed: 20 },
        { month: t("reports.chart.months.m12"), draft: 6, pending: 15, completed: 25 }
      ],
      "department_stat": [
        { department: t("dept.tech"), count: 45 },
        { department: t("dept.legal"), count: 38 },
        { department: t("dept.finance"), count: 32 },
        { department: t("dept.hr"), count: 25 },
        { department: t("dept.marketing"), count: 16 }
      ],
      "contract_amount": [
        { type: t("reports.type.purchase"), amount: 85e5 },
        { type: t("reports.type.service"), amount: 62e5 },
        { type: t("reports.type.rent"), amount: 38e5 },
        { type: t("reports.type.labor"), amount: 15e5 },
        { type: t("reports.type.other"), amount: 9e5 }
      ]
    }));
    const usingMockData = ref(false);
    const loadAllChartData = async () => {
      try {
        const statusRes = await getContractStatusDistribution();
        chartDataCache["contract_status"] = statusRes.data || statusRes || [];
        const typeRes = await getContractTypeDistribution();
        chartDataCache["contract_type"] = typeRes.data || typeRes || [];
        const trendRes = await getContractTrend();
        chartDataCache["contract_trend"] = trendRes.data || trendRes || [];
        const deptRes = await getDepartmentStatistics();
        chartDataCache["department_stat"] = deptRes.data || deptRes || [];
        chartDataCache["contract_amount"] = mockChartData.value["contract_amount"];
      } catch (error) {
        console.error("加载图表数据失败:", error);
        usingMockData.value = true;
        Object.assign(chartDataCache, mockChartData.value);
      }
    };
    watch(locale, () => {
      chartDataCache["contract_amount"] = mockChartData.value["contract_amount"];
      if (usingMockData.value) {
        Object.assign(chartDataCache, mockChartData.value);
      }
      chartComponents.value.forEach((chart) => {
        chart.data = chartDataCache[chart.dataSourceId] || chart.data;
      });
      if (selectedChart.value) {
        selectedChart.value.data = chartDataCache[selectedChart.value.dataSourceId] || selectedChart.value.data;
      }
    });
    const handleRefreshData = async () => {
      if (!selectedChart.value) return;
      try {
        const dataSourceId = selectedChart.value.dataSourceId;
        let res;
        switch (dataSourceId) {
          case "contract_status":
            res = await getContractStatusDistribution();
            chartDataCache["contract_status"] = res.data || res || [];
            break;
          case "contract_type":
            res = await getContractTypeDistribution();
            chartDataCache["contract_type"] = res.data || res || [];
            break;
          case "contract_trend":
            res = await getContractTrend();
            chartDataCache["contract_trend"] = res.data || res || [];
            break;
          case "department_stat":
            res = await getDepartmentStatistics();
            chartDataCache["department_stat"] = res.data || res || [];
            break;
          default:
            break;
        }
        selectedChart.value.data = chartDataCache[dataSourceId] || [];
        ElMessage.success(t("reports.designer.refreshSuccess"));
      } catch (error) {
        console.error("刷新数据失败:", error);
        ElMessage.error(t("reports.designer.refreshError"));
      }
    };
    const handleDragStart = (event, chartType) => {
      event.dataTransfer.setData("chartType", JSON.stringify(chartType));
    };
    const handleDragOver = (event) => {
      event.preventDefault();
    };
    const handleDrop = (event) => {
      event.preventDefault();
      const chartTypeData = event.dataTransfer.getData("chartType");
      if (!chartTypeData) return;
      const chartType = JSON.parse(chartTypeData);
      const newChart = {
        id: `chart_${Date.now()}`,
        type: chartType.type,
        title: `${chartType.label}`,
        dataSourceId: selectedDataSource.value || "contract_status",
        dataField: "count",
        labelField: chartType.type === "contract_trend" ? "month" : chartType.type === "contract_amount" ? "type" : "status",
        data: []
      };
      newChart.data = chartDataCache[newChart.dataSourceId] || [];
      chartComponents.value = [...chartComponents.value, newChart];
    };
    const handleCanvasClick = () => {
      selectedChart.value = null;
    };
    const handleChartClick = (chart) => {
      selectedChart.value = chart;
    };
    const handleEditChart = (chart) => {
      editingChart.value = { ...chart };
      editDialogVisible.value = true;
    };
    const confirmEditChart = () => {
      if (!editingChart.value) return;
      const index = chartComponents.value.findIndex((c) => c.id === editingChart.value.id);
      if (index !== -1) {
        editingChart.value.data = chartDataCache[editingChart.value.dataSourceId] || [];
        chartComponents.value[index] = { ...editingChart.value };
      }
      editDialogVisible.value = false;
      editingChart.value = null;
      selectedChart.value = null;
    };
    const handleDeleteChart = (index) => {
      ElMessageBox.confirm(t("reports.designer.deleteConfirm"), t("reports.designer.tip"), {
        confirmButtonText: t("reports.designer.confirm"),
        cancelButtonText: t("reports.designer.cancel"),
        type: "warning"
      }).then(() => {
        chartComponents.value.splice(index, 1);
        selectedChart.value = null;
        ElMessage.success(t("reports.designer.deleteSuccess"));
      }).catch(() => {
      });
    };
    const getChartOption = (chart) => {
      const data = chart.data || [];
      const dataField = chart.dataField;
      const labelField = chart.labelField;
      if (chart.type === "bar") {
        return getBarOption(data, dataField, labelField, chart.title);
      } else if (chart.type === "line") {
        return getLineOption(data, dataField, labelField, chart.title);
      } else if (chart.type === "pie") {
        return getPieOption(data, dataField, labelField, chart.title);
      }
      return {};
    };
    const getBarOption = (data, dataField, labelField, title) => {
      const labels = data.map((item) => item[labelField]);
      const values = data.map((item) => item[dataField]);
      return {
        tooltip: {
          trigger: "axis",
          axisPointer: { type: "shadow" }
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "15%",
          containLabel: true
        },
        xAxis: {
          type: "category",
          data: labels,
          axisLine: { lineStyle: { color: "#e2e8f0" } },
          axisLabel: { color: "#64748b" }
        },
        yAxis: {
          type: "value",
          axisLine: { lineStyle: { color: "#e2e8f0" } },
          axisLabel: { color: "#64748b" },
          splitLine: { lineStyle: { color: "#f1f5f9" } }
        },
        series: [
          {
            name: title,
            type: "bar",
            data: values,
            itemStyle: {
              color: "#409EFF",
              borderRadius: [4, 4, 0, 0]
            },
            barWidth: "60%"
          }
        ]
      };
    };
    const getLineOption = (data, dataField, labelField, title) => {
      if (labelField === "month") {
        return {
          tooltip: { trigger: "axis" },
          legend: {
            data: [t("reports.status.draft"), t("reports.status.pending"), t("reports.status.completed")],
            top: 0,
            textStyle: { color: "#64748b" }
          },
          grid: {
            left: "3%",
            right: "4%",
            bottom: "3%",
            top: "20%",
            containLabel: true
          },
          xAxis: {
            type: "category",
            data: data.map((item) => item.month),
            axisLine: { lineStyle: { color: "#e2e8f0" } },
            axisLabel: { color: "#64748b" }
          },
          yAxis: {
            type: "value",
            axisLine: { lineStyle: { color: "#e2e8f0" } },
            axisLabel: { color: "#64748b" },
            splitLine: { lineStyle: { color: "#f1f5f9" } }
          },
          series: [
            {
              name: t("reports.status.draft"),
              type: "line",
              smooth: true,
              data: data.map((item) => item.draft),
              itemStyle: { color: "#94a3b8" }
            },
            {
              name: t("reports.status.pending"),
              type: "line",
              smooth: true,
              data: data.map((item) => item.pending),
              itemStyle: { color: "#f59e0b" }
            },
            {
              name: t("reports.status.completed"),
              type: "line",
              smooth: true,
              data: data.map((item) => item.completed),
              itemStyle: { color: "#22c55e" }
            }
          ]
        };
      }
      const labels = data.map((item) => item[labelField]);
      const values = data.map((item) => item[dataField]);
      return {
        tooltip: { trigger: "axis" },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "15%",
          containLabel: true
        },
        xAxis: {
          type: "category",
          data: labels,
          axisLine: { lineStyle: { color: "#e2e8f0" } },
          axisLabel: { color: "#64748b" }
        },
        yAxis: {
          type: "value",
          axisLine: { lineStyle: { color: "#e2e8f0" } },
          axisLabel: { color: "#64748b" },
          splitLine: { lineStyle: { color: "#f1f5f9" } }
        },
        series: [
          {
            name: title,
            type: "line",
            smooth: true,
            data: values,
            itemStyle: { color: "#67C23A" },
            areaStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: "rgba(103, 194, 58, 0.3)" },
                  { offset: 1, color: "rgba(103, 194, 58, 0.05)" }
                ]
              }
            }
          }
        ]
      };
    };
    const getPieOption = (data, dataField, labelField, title) => {
      const pieData = data.map((item, index) => ({
        value: item[dataField],
        name: item[labelField],
        itemStyle: {
          color: ["#409EFF", "#67C23A", "#E6A23C", "#F56C6C", "#909399"][index % 5]
        }
      }));
      return {
        tooltip: {
          trigger: "item",
          formatter: "{b}: {c} ({d}%)"
        },
        legend: {
          orient: "vertical",
          right: 10,
          top: "center",
          textStyle: { color: "#64748b" }
        },
        series: [
          {
            name: title,
            type: "pie",
            radius: ["45%", "70%"],
            center: ["35%", "50%"],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 6,
              borderColor: "#fff",
              borderWidth: 2
            },
            label: { show: false },
            emphasis: {
              label: {
                show: true,
                fontSize: 14,
                fontWeight: "bold"
              }
            },
            labelLine: { show: false },
            data: pieData
          }
        ]
      };
    };
    const handleBack = () => {
      router.back();
    };
    const handlePreview = () => {
      if (chartComponents.value.length === 0) {
        ElMessage.warning(t("reports.designer.addChartFirst"));
        return;
      }
      previewVisible.value = true;
    };
    const handleSave = async () => {
      if (!reportName.value) {
        ElMessage.warning(t("reports.designer.reportNameRequired"));
        return;
      }
      ({
        name: reportName.value,
        components: chartComponents.value
      });
      try {
        ElMessage.success(t("reports.designer.saveSuccess"));
      } catch (error) {
        console.error("保存失败:", error);
        ElMessage.error(t("reports.designer.saveError"));
      }
    };
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_option = resolveComponent("el-option");
      const _component_el_select = resolveComponent("el-select");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_divider = resolveComponent("el-divider");
      const _component_el_dialog = resolveComponent("el-dialog");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createVNode(_component_el_button, {
              onClick: handleBack,
              icon: unref(arrow_left_default)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("reports.designer.back")), 1)
              ]),
              _: 1
            }, 8, ["icon"]),
            createVNode(_component_el_input, {
              modelValue: reportName.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => reportName.value = $event),
              placeholder: unref(t)("reports.designer.reportNamePlaceholder"),
              class: "report-name-input",
              style: { "width": "200px" }
            }, null, 8, ["modelValue", "placeholder"])
          ]),
          createBaseVNode("div", _hoisted_4, [
            createVNode(_component_el_button, { onClick: handlePreview }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("reports.designer.preview")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              onClick: handleSave,
              type: "primary",
              icon: unref(check_default)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("reports.designer.save")), 1)
              ]),
              _: 1
            }, 8, ["icon"])
          ])
        ]),
        createBaseVNode("div", _hoisted_5, [
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, toDisplayString(unref(t)("reports.designer.chartComponents")), 1),
            createBaseVNode("div", _hoisted_8, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(chartTypes.value, (chartType) => {
                return openBlock(), createElementBlock("div", {
                  key: chartType.type,
                  class: "palette-item",
                  draggable: "true",
                  onDragstart: ($event) => handleDragStart($event, chartType)
                }, [
                  createBaseVNode("div", {
                    class: "item-icon",
                    style: normalizeStyle({ background: chartType.color })
                  }, [
                    (openBlock(), createBlock(resolveDynamicComponent(chartType.icon)))
                  ], 4),
                  createBaseVNode("span", _hoisted_10, toDisplayString(chartType.label), 1)
                ], 40, _hoisted_9);
              }), 128))
            ]),
            createBaseVNode("div", _hoisted_11, [
              createBaseVNode("div", _hoisted_12, toDisplayString(unref(t)("reports.designer.dataSource")), 1),
              createVNode(_component_el_select, {
                modelValue: selectedDataSource.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedDataSource.value = $event),
                placeholder: unref(t)("reports.designer.selectDataSource"),
                style: { "width": "100%" }
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(dataSources.value, (ds) => {
                    return openBlock(), createBlock(_component_el_option, {
                      key: ds.id,
                      label: ds.name,
                      value: ds.id
                    }, null, 8, ["label", "value"]);
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue", "placeholder"])
            ])
          ]),
          createBaseVNode("div", {
            class: "design-canvas",
            ref_key: "canvasContainer",
            ref: canvasContainer,
            onDragover: handleDragOver,
            onDrop: handleDrop,
            onClick: handleCanvasClick
          }, [
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("span", _hoisted_14, toDisplayString(reportName.value || unref(t)("reports.designer.untitledReport")), 1)
            ]),
            chartComponents.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_15, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(chartComponents.value, (chart, index) => {
                var _a;
                return openBlock(), createElementBlock("div", {
                  key: chart.id,
                  class: normalizeClass(["chart-item", { selected: ((_a = selectedChart.value) == null ? void 0 : _a.id) === chart.id }]),
                  onClick: withModifiers(($event) => handleChartClick(chart), ["stop"])
                }, [
                  createBaseVNode("div", _hoisted_17, [
                    createBaseVNode("span", _hoisted_18, toDisplayString(chart.title), 1),
                    createBaseVNode("div", _hoisted_19, [
                      createVNode(_component_el_button, {
                        size: "small",
                        text: "",
                        onClick: withModifiers(($event) => handleEditChart(chart), ["stop"])
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(edit_default))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["onClick"]),
                      createVNode(_component_el_button, {
                        size: "small",
                        text: "",
                        type: "danger",
                        onClick: withModifiers(($event) => handleDeleteChart(index), ["stop"])
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(delete_default))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["onClick"])
                    ])
                  ]),
                  createBaseVNode("div", _hoisted_20, [
                    chart.data ? (openBlock(), createBlock(unref(src_default), {
                      key: 0,
                      class: "preview-chart",
                      option: getChartOption(chart),
                      autoresize: ""
                    }, null, 8, ["option"])) : (openBlock(), createElementBlock("div", _hoisted_21, [
                      createVNode(_component_el_icon, { size: 40 }, {
                        default: withCtx(() => [
                          createVNode(unref(data_analysis_default))
                        ]),
                        _: 1
                      }),
                      createBaseVNode("span", null, toDisplayString(unref(t)("reports.designer.clickToConfigure")), 1)
                    ]))
                  ])
                ], 10, _hoisted_16);
              }), 128))
            ])) : (openBlock(), createElementBlock("div", _hoisted_22, [
              createVNode(_component_el_icon, { size: 60 }, {
                default: withCtx(() => [
                  createVNode(unref(grid_default))
                ]),
                _: 1
              }),
              createBaseVNode("p", null, toDisplayString(unref(t)("reports.designer.dragHint")), 1),
              createBaseVNode("p", _hoisted_23, toDisplayString(unref(t)("reports.designer.supportedCharts")), 1)
            ]))
          ], 544),
          createBaseVNode("div", _hoisted_24, [
            createBaseVNode("div", _hoisted_25, toDisplayString(selectedChart.value ? unref(t)("reports.designer.chartConfig") : unref(t)("reports.designer.reportProperties")), 1),
            selectedChart.value ? (openBlock(), createElementBlock("div", _hoisted_26, [
              createVNode(_component_el_form, {
                "label-width": "80px",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.chartTitle")
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: selectedChart.value.title,
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => selectedChart.value.title = $event),
                        placeholder: unref(t)("reports.designer.chartTitlePlaceholder")
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.chartType")
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_tag, {
                        type: getChartTypeInfo(selectedChart.value.type).tagType
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(getChartTypeInfo(selectedChart.value.type).label), 1)
                        ]),
                        _: 1
                      }, 8, ["type"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.dataSource")
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_select, {
                        modelValue: selectedChart.value.dataSourceId,
                        "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => selectedChart.value.dataSourceId = $event),
                        placeholder: unref(t)("reports.designer.selectDataSource"),
                        style: { "width": "100%" }
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(dataSources.value, (ds) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: ds.id,
                              label: ds.name,
                              value: ds.id
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.dataField")
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_select, {
                        modelValue: selectedChart.value.dataField,
                        "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => selectedChart.value.dataField = $event),
                        placeholder: unref(t)("reports.designer.selectDataField"),
                        style: { "width": "100%" }
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(getDataSourceFields(selectedChart.value.dataSourceId), (field) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: field.value,
                              label: field.label,
                              value: field.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.labelField")
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_select, {
                        modelValue: selectedChart.value.labelField,
                        "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => selectedChart.value.labelField = $event),
                        placeholder: unref(t)("reports.designer.selectLabelField"),
                        style: { "width": "100%" }
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(getDataSourceFields(selectedChart.value.dataSourceId), (field) => {
                            return openBlock(), createBlock(_component_el_option, {
                              key: field.value,
                              label: field.label,
                              value: field.value
                            }, null, 8, ["label", "value"]);
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_form_item, null, {
                    default: withCtx(() => [
                      createVNode(_component_el_button, {
                        type: "primary",
                        onClick: handleRefreshData
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(unref(t)("reports.designer.refreshData")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ])) : (openBlock(), createElementBlock("div", _hoisted_27, [
              createVNode(_component_el_form, {
                "label-width": "80px",
                size: "small"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.reportName")
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_input, {
                        modelValue: reportName.value,
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => reportName.value = $event),
                        placeholder: unref(t)("reports.designer.reportNamePlaceholder")
                      }, null, 8, ["modelValue", "placeholder"])
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_form_item, {
                    label: unref(t)("reports.designer.createdAt")
                  }, {
                    default: withCtx(() => [
                      createBaseVNode("span", null, toDisplayString(currentDate.value), 1)
                    ]),
                    _: 1
                  }, 8, ["label"]),
                  createVNode(_component_el_divider, null, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(unref(t)("reports.designer.availableDataSources")), 1)
                    ]),
                    _: 1
                  }),
                  createBaseVNode("div", _hoisted_28, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(dataSources.value, (ds) => {
                      return openBlock(), createElementBlock("div", {
                        key: ds.id,
                        class: "datasource-item"
                      }, [
                        createBaseVNode("div", _hoisted_29, toDisplayString(ds.name), 1),
                        createBaseVNode("div", _hoisted_30, toDisplayString(ds.description), 1)
                      ]);
                    }), 128))
                  ])
                ]),
                _: 1
              })
            ]))
          ])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: previewVisible.value,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => previewVisible.value = $event),
          title: unref(t)("reports.designer.previewTitle"),
          width: "90%",
          top: "5vh"
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_31, [
              createBaseVNode("div", _hoisted_32, [
                createBaseVNode("h2", null, toDisplayString(reportName.value), 1)
              ]),
              createBaseVNode("div", _hoisted_33, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(chartComponents.value, (chart) => {
                  return openBlock(), createElementBlock("div", {
                    key: chart.id,
                    class: "preview-chart-item"
                  }, [
                    createBaseVNode("h3", null, toDisplayString(chart.title), 1),
                    chart.data ? (openBlock(), createBlock(unref(src_default), {
                      key: 0,
                      class: "full-chart",
                      option: getChartOption(chart),
                      autoresize: ""
                    }, null, 8, ["option"])) : createCommentVNode("", true)
                  ]);
                }), 128))
              ])
            ])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: editDialogVisible.value,
          "onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => editDialogVisible.value = $event),
          title: editingChart.value ? unref(t)("reports.designer.editChart") : unref(t)("reports.designer.addChart"),
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[13] || (_cache[13] = ($event) => editDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("reports.designer.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: confirmEditChart
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unref(t)("reports.designer.confirm")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: editingChart.value,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: unref(t)("reports.designer.chartTitle")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: editingChart.value.title,
                      "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => editingChart.value.title = $event),
                      placeholder: unref(t)("reports.designer.chartTitlePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("reports.designer.chartType")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: editingChart.value.type,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => editingChart.value.type = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(chartTypes.value, (ct) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: ct.type,
                            label: ct.label,
                            value: ct.type
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("reports.designer.dataSource")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: editingChart.value.dataSourceId,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => editingChart.value.dataSourceId = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(dataSources.value, (ds) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: ds.id,
                            label: ds.name,
                            value: ds.id
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("reports.designer.dataField")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: editingChart.value.dataField,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => editingChart.value.dataField = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(getDataSourceFields(editingChart.value.dataSourceId), (field) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: field.value,
                            label: field.label,
                            value: field.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: unref(t)("reports.designer.labelField")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_select, {
                      modelValue: editingChart.value.labelField,
                      "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => editingChart.value.labelField = $event),
                      style: { "width": "100%" }
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(getDataSourceFields(editingChart.value.dataSourceId), (field) => {
                          return openBlock(), createBlock(_component_el_option, {
                            key: field.value,
                            label: field.label,
                            value: field.value
                          }, null, 8, ["label", "value"]);
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const designer = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-fadef092"]]);
export {
  designer as default
};
