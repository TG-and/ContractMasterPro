import { aV as useI18n, aU as useRouter, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, u as unref, M as createVNode, V as withDirectives, aY as vModelSelect, Y as createTextVNode, R as normalizeClass, aW as createStaticVNode, F as Fragment, ab as renderList, I as createBlock, c as computed, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { u as use, s as src_default, i as install, a as install$1, b as install$2, c as install$3, d as install$4, e as install$5, f as install$6, g as install$7 } from "./echarts-BG7hjmyV.js";
import { a as useLocaleStore, s as service, f as formatCurrency } from "./index-B2dJdZDe.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "report-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "header-actions" };
const _hoisted_7 = { class: "date-picker-wrapper" };
const _hoisted_8 = { value: "week" };
const _hoisted_9 = { value: "month" };
const _hoisted_10 = { value: "quarter" };
const _hoisted_11 = { value: "year" };
const _hoisted_12 = { value: "all" };
const _hoisted_13 = ["loading"];
const _hoisted_14 = { class: "stats-cards" };
const _hoisted_15 = { class: "stat-card" };
const _hoisted_16 = { class: "stat-info" };
const _hoisted_17 = { class: "stat-value" };
const _hoisted_18 = { class: "stat-label" };
const _hoisted_19 = { class: "stat-card" };
const _hoisted_20 = { class: "stat-info" };
const _hoisted_21 = { class: "stat-value" };
const _hoisted_22 = { class: "stat-label" };
const _hoisted_23 = { class: "stat-card" };
const _hoisted_24 = { class: "stat-info" };
const _hoisted_25 = { class: "stat-value" };
const _hoisted_26 = { class: "stat-label" };
const _hoisted_27 = { class: "stat-card" };
const _hoisted_28 = { class: "stat-info" };
const _hoisted_29 = { class: "stat-value" };
const _hoisted_30 = { class: "stat-label" };
const _hoisted_31 = { class: "currency-section" };
const _hoisted_32 = { class: "section-card" };
const _hoisted_33 = { class: "card-header" };
const _hoisted_34 = { class: "card-header-tip" };
const _hoisted_35 = {
  key: 0,
  class: "currency-grid"
};
const _hoisted_36 = { class: "currency-code" };
const _hoisted_37 = { class: "currency-amount" };
const _hoisted_38 = { class: "currency-count" };
const _hoisted_39 = { class: "charts-grid" };
const _hoisted_40 = { class: "chart-card" };
const _hoisted_41 = { class: "card-header" };
const _hoisted_42 = { class: "chart-body" };
const _hoisted_43 = { class: "chart-card" };
const _hoisted_44 = { class: "card-header" };
const _hoisted_45 = { class: "chart-body" };
const _hoisted_46 = { class: "chart-card wide" };
const _hoisted_47 = { class: "card-header" };
const _hoisted_48 = { class: "chart-body" };
const _hoisted_49 = { class: "chart-card" };
const _hoisted_50 = { class: "card-header" };
const _hoisted_51 = { class: "chart-body" };
const _hoisted_52 = { class: "efficiency-section" };
const _hoisted_53 = { class: "section-card" };
const _hoisted_54 = { class: "card-header" };
const _hoisted_55 = { class: "efficiency-grid" };
const _hoisted_56 = { class: "efficiency-item" };
const _hoisted_57 = { class: "efficiency-value" };
const _hoisted_58 = { class: "efficiency-label" };
const _hoisted_59 = { class: "efficiency-item" };
const _hoisted_60 = { class: "efficiency-value" };
const _hoisted_61 = { class: "efficiency-label" };
const _hoisted_62 = { class: "efficiency-item" };
const _hoisted_63 = { class: "efficiency-value" };
const _hoisted_64 = { class: "efficiency-label" };
const _hoisted_65 = { class: "efficiency-item" };
const _hoisted_66 = { class: "efficiency-value" };
const _hoisted_67 = { class: "efficiency-label" };
const PRIMARY_COLOR = "#135bec";
const _sfc_main = {
  __name: "dashboard",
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
    const router = useRouter();
    const localeStore = useLocaleStore();
    const currencyStats = ref([]);
    const dateRange = ref(null);
    const quickDateRange = ref("month");
    const loading = ref(false);
    const exportLoading = ref(false);
    const stats = reactive({
      totalContracts: 0,
      totalAmount: 0,
      pendingApproval: 0,
      expiringSoon: 0,
      contractChange: 0,
      amountChange: 0
    });
    const statusData = ref([]);
    const typeData = ref([]);
    const trendData = ref([]);
    const deptData = ref([]);
    const efficiency = reactive({
      avgDays: 0,
      todayApproved: 0,
      weekApproved: 0,
      approvalRate: 0
    });
    const avgTimeText = computed(() => t("reports.dashboard.days", { days: efficiency.avgDays }));
    const dateShortcuts = computed(() => [
      {
        text: t("reports.lastWeek"),
        value: () => {
          const end = /* @__PURE__ */ new Date();
          const start = /* @__PURE__ */ new Date();
          start.setTime(start.getTime() - 3600 * 1e3 * 24 * 7);
          return [start, end];
        }
      },
      {
        text: t("reports.lastMonth"),
        value: () => {
          const end = /* @__PURE__ */ new Date();
          const start = /* @__PURE__ */ new Date();
          start.setTime(start.getTime() - 3600 * 1e3 * 24 * 30);
          return [start, end];
        }
      },
      {
        text: t("reports.lastQuarter"),
        value: () => {
          const end = /* @__PURE__ */ new Date();
          const start = /* @__PURE__ */ new Date();
          start.setTime(start.getTime() - 3600 * 1e3 * 24 * 90);
          return [start, end];
        }
      }
    ]);
    function getQueryParams() {
      const params = {};
      if (dateRange.value && dateRange.value.length === 2) {
        params.startDate = dateRange.value[0];
        params.endDate = dateRange.value[1];
      } else if (quickDateRange.value && quickDateRange.value !== "all") {
        const end = /* @__PURE__ */ new Date();
        const start = /* @__PURE__ */ new Date();
        switch (quickDateRange.value) {
          case "week":
            start.setTime(start.getTime() - 3600 * 1e3 * 24 * 7);
            break;
          case "month":
            start.setTime(start.getTime() - 3600 * 1e3 * 24 * 30);
            break;
          case "quarter":
            start.setTime(start.getTime() - 3600 * 1e3 * 24 * 90);
            break;
          case "year":
            start.setFullYear(start.getFullYear() - 1);
            break;
        }
        params.startDate = start.toISOString().split("T")[0];
        params.endDate = end.toISOString().split("T")[0];
      }
      return params;
    }
    async function fetchData() {
      loading.value = true;
      getQueryParams();
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        stats.totalContracts = 156;
        try {
          const groups = await service.get("/contracts/stats-by-currency");
          currencyStats.value = Array.isArray(groups) ? groups : [];
        } catch (e) {
          currencyStats.value = [];
        }
        const defaultGroup = currencyStats.value.find(
          (g) => g.currency === (localeStore.defaultCurrency || "CNY")
        );
        stats.totalAmount = defaultGroup ? defaultGroup.totalAmount : 0;
        stats.pendingApproval = 12;
        stats.expiringSoon = 8;
        stats.contractChange = 12;
        stats.amountChange = 8;
        statusData.value = [
          { key: "completed", value: 89, color: "#22c55e" },
          { key: "pending", value: 23, color: "#f59e0b" },
          { key: "reviewing", value: 15, color: "#6366f1" },
          { key: "draft", value: 18, color: "#94a3b8" },
          { key: "rejected", value: 11, color: "#ef4444" }
        ];
        typeData.value = [
          { key: "purchase", value: 45 },
          { key: "service", value: 52 },
          { key: "rent", value: 28 },
          { key: "labor", value: 20 },
          { key: "other", value: 11 }
        ];
        trendData.value = [
          { monthKey: "m8", draft: 5, pending: 8, completed: 15 },
          { monthKey: "m9", draft: 3, pending: 12, completed: 18 },
          { monthKey: "m10", draft: 8, pending: 6, completed: 22 },
          { monthKey: "m11", draft: 4, pending: 10, completed: 20 },
          { monthKey: "m12", draft: 6, pending: 15, completed: 25 },
          { monthKey: "m1", draft: 3, pending: 9, completed: 28 },
          { monthKey: "m2", draft: 5, pending: 12, completed: 15 }
        ];
        deptData.value = [
          { key: "tech", value: 45 },
          { key: "legal", value: 38 },
          { key: "finance", value: 32 },
          { key: "hr", value: 25 },
          { key: "marketing", value: 16 }
        ];
        efficiency.avgDays = 2.5;
        efficiency.todayApproved = 8;
        efficiency.weekApproved = 45;
        efficiency.approvalRate = 87;
      } catch (error) {
        console.error("Failed to fetch statistics:", error);
        ElMessage.error(t("reports.fetchError"));
      } finally {
        loading.value = false;
      }
    }
    function formatAmount(amount) {
      return new Intl.NumberFormat(locale.value, {
        style: "currency",
        currency: localeStore.defaultCurrency || "CNY",
        notation: "compact",
        maximumFractionDigits: 1
      }).format(amount || 0);
    }
    function formatCurrencyAmount(amount, currency) {
      return formatCurrency(amount || 0, currency, locale.value);
    }
    function handleDateChange(value) {
      if (value) {
        quickDateRange.value = "";
      }
      fetchData();
    }
    function handleQuickDateChange() {
      if (quickDateRange.value) {
        dateRange.value = null;
      }
      fetchData();
    }
    async function handleExport() {
      exportLoading.value = true;
      try {
        const params = getQueryParams();
        await new Promise((resolve) => setTimeout(resolve, 1e3));
        ElMessage.success(t("reports.exportSuccess"));
      } catch (error) {
        ElMessage.error(t("reports.exportError"));
      } finally {
        exportLoading.value = false;
      }
    }
    function handleDesignReport() {
      router.push("/reports/designer");
    }
    const statusChartOption = computed(() => ({
      tooltip: {
        trigger: "item",
        formatter: "{b}: {c} ({d}%)"
      },
      legend: {
        orient: "vertical",
        right: 10,
        top: "center",
        textStyle: {
          color: "#64748b"
        }
      },
      series: [
        {
          name: t("reports.statusDistribution"),
          type: "pie",
          radius: ["45%", "70%"],
          center: ["35%", "50%"],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 6,
            borderColor: "#fff",
            borderWidth: 2
          },
          label: {
            show: false
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              fontWeight: "bold"
            }
          },
          labelLine: {
            show: false
          },
          data: statusData.value.map((item) => ({
            value: item.value,
            name: t(`reports.status.${item.key}`),
            itemStyle: { color: item.color }
          }))
        }
      ]
    }));
    const typeChartOption = computed(() => ({
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow"
        }
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        top: "10%",
        containLabel: true
      },
      xAxis: {
        type: "value",
        axisLine: {
          lineStyle: {
            color: "#e2e8f0"
          }
        },
        axisLabel: {
          color: "#64748b"
        },
        splitLine: {
          lineStyle: {
            color: "#f1f5f9"
          }
        }
      },
      yAxis: {
        type: "category",
        data: typeData.value.map((item) => t(`reports.type.${item.key}`)),
        axisLine: {
          lineStyle: {
            color: "#e2e8f0"
          }
        },
        axisLabel: {
          color: "#64748b"
        }
      },
      series: [
        {
          name: t("reports.typeDistribution"),
          type: "bar",
          data: typeData.value.map((item) => item.value),
          itemStyle: {
            color: PRIMARY_COLOR,
            borderRadius: [0, 4, 4, 0]
          },
          barWidth: "60%"
        }
      ]
    }));
    const trendChartOption = computed(() => ({
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross"
        }
      },
      legend: {
        data: [t("reports.status.draft"), t("reports.status.pending"), t("reports.status.completed")],
        top: 0,
        textStyle: {
          color: "#64748b"
        }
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
        boundaryGap: false,
        data: trendData.value.map((item) => t(`reports.chart.months.${item.monthKey}`)),
        axisLine: {
          lineStyle: {
            color: "#e2e8f0"
          }
        },
        axisLabel: {
          color: "#64748b"
        }
      },
      yAxis: {
        type: "value",
        axisLine: {
          lineStyle: {
            color: "#e2e8f0"
          }
        },
        axisLabel: {
          color: "#64748b"
        },
        splitLine: {
          lineStyle: {
            color: "#f1f5f9"
          }
        }
      },
      series: [
        {
          name: t("reports.status.completed"),
          type: "line",
          smooth: true,
          data: trendData.value.map((item) => item.completed),
          itemStyle: {
            color: "#22c55e"
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(34, 197, 94, 0.3)" },
                { offset: 1, color: "rgba(34, 197, 94, 0.05)" }
              ]
            }
          }
        },
        {
          name: t("reports.status.pending"),
          type: "line",
          smooth: true,
          data: trendData.value.map((item) => item.pending),
          itemStyle: {
            color: "#f59e0b"
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(245, 158, 11, 0.3)" },
                { offset: 1, color: "rgba(245, 158, 11, 0.05)" }
              ]
            }
          }
        },
        {
          name: t("reports.status.draft"),
          type: "line",
          smooth: true,
          data: trendData.value.map((item) => item.draft),
          itemStyle: {
            color: "#94a3b8"
          },
          areaStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: "rgba(148, 163, 184, 0.3)" },
                { offset: 1, color: "rgba(148, 163, 184, 0.05)" }
              ]
            }
          }
        }
      ]
    }));
    const deptChartOption = computed(() => ({
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow"
        }
      },
      grid: {
        left: "3%",
        right: "4%",
        bottom: "3%",
        top: "10%",
        containLabel: true
      },
      xAxis: {
        type: "value",
        axisLine: {
          lineStyle: {
            color: "#e2e8f0"
          }
        },
        axisLabel: {
          color: "#64748b"
        },
        splitLine: {
          lineStyle: {
            color: "#f1f5f9"
          }
        }
      },
      yAxis: {
        type: "category",
        data: deptData.value.map((item) => t(`dept.${item.key}`)),
        axisLine: {
          lineStyle: {
            color: "#e2e8f0"
          }
        },
        axisLabel: {
          color: "#64748b"
        }
      },
      series: [
        {
          name: t("reports.departmentStatistics"),
          type: "bar",
          data: deptData.value.map((item) => item.value),
          itemStyle: {
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 1,
              y2: 0,
              colorStops: [
                { offset: 0, color: PRIMARY_COLOR },
                { offset: 1, color: "#6366f1" }
              ]
            },
            borderRadius: [0, 4, 4, 0]
          },
          barWidth: "60%"
        }
      ]
    }));
    onMounted(() => {
      fetchData();
    });
    return (_ctx, _cache) => {
      const _component_el_date_picker = resolveComponent("el-date-picker");
      const _component_el_empty = resolveComponent("el-empty");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(unref(t)("reports.title")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(unref(t)("reports.desc")), 1)
          ]),
          createBaseVNode("div", _hoisted_6, [
            createBaseVNode("div", _hoisted_7, [
              createVNode(_component_el_date_picker, {
                modelValue: dateRange.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => dateRange.value = $event),
                type: "daterange",
                "range-separator": "-",
                "start-placeholder": unref(t)("reports.startDate"),
                "end-placeholder": unref(t)("reports.endDate"),
                format: "YYYY-MM-DD",
                "value-format": "YYYY-MM-DD",
                clearable: true,
                shortcuts: dateShortcuts.value,
                onChange: handleDateChange
              }, null, 8, ["modelValue", "start-placeholder", "end-placeholder", "shortcuts"])
            ]),
            withDirectives(createBaseVNode("select", {
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => quickDateRange.value = $event),
              class: "date-select",
              onChange: handleQuickDateChange
            }, [
              createBaseVNode("option", _hoisted_8, toDisplayString(unref(t)("reports.thisWeek")), 1),
              createBaseVNode("option", _hoisted_9, toDisplayString(unref(t)("reports.thisMonth")), 1),
              createBaseVNode("option", _hoisted_10, toDisplayString(unref(t)("reports.thisQuarter")), 1),
              createBaseVNode("option", _hoisted_11, toDisplayString(unref(t)("reports.thisYear")), 1),
              createBaseVNode("option", _hoisted_12, toDisplayString(unref(t)("reports.all")), 1)
            ], 544), [
              [vModelSelect, quickDateRange.value]
            ]),
            createBaseVNode("button", {
              class: "btn-export",
              onClick: handleExport,
              loading: exportLoading.value
            }, [
              _cache[2] || (_cache[2] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                createBaseVNode("polyline", { points: "7,10 12,15 17,10" }),
                createBaseVNode("line", {
                  x1: "12",
                  y1: "15",
                  x2: "12",
                  y2: "3"
                })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("reports.export")), 1)
            ], 8, _hoisted_13),
            createBaseVNode("button", {
              class: "btn-design",
              onClick: handleDesignReport
            }, [
              _cache[3] || (_cache[3] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M12 20h9" }),
                createBaseVNode("path", { d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" })
              ], -1)),
              createTextVNode(" " + toDisplayString(unref(t)("reports.dashboard.designReport")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_14, [
          createBaseVNode("div", _hoisted_15, [
            _cache[4] || (_cache[4] = createBaseVNode("div", { class: "stat-icon total" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
                createBaseVNode("polyline", { points: "14,2 14,8 20,8" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_16, [
              createBaseVNode("span", _hoisted_17, toDisplayString(stats.totalContracts), 1),
              createBaseVNode("span", _hoisted_18, toDisplayString(unref(t)("reports.totalContracts")), 1),
              createBaseVNode("span", {
                class: normalizeClass(["stat-change", stats.contractChange >= 0 ? "up" : "down"])
              }, toDisplayString(stats.contractChange >= 0 ? "+" : "") + toDisplayString(stats.contractChange) + "% ", 3)
            ])
          ]),
          createBaseVNode("div", _hoisted_19, [
            _cache[5] || (_cache[5] = createBaseVNode("div", { class: "stat-icon amount" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("line", {
                  x1: "12",
                  y1: "1",
                  x2: "12",
                  y2: "23"
                }),
                createBaseVNode("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_20, [
              createBaseVNode("span", _hoisted_21, toDisplayString(formatAmount(stats.totalAmount)), 1),
              createBaseVNode("span", _hoisted_22, toDisplayString(unref(t)("reports.totalAmount")), 1),
              createBaseVNode("span", {
                class: normalizeClass(["stat-change", stats.amountChange >= 0 ? "up" : "down"])
              }, toDisplayString(stats.amountChange >= 0 ? "+" : "") + toDisplayString(stats.amountChange) + "% ", 3)
            ])
          ]),
          createBaseVNode("div", _hoisted_23, [
            _cache[6] || (_cache[6] = createBaseVNode("div", { class: "stat-icon pending" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("circle", {
                  cx: "12",
                  cy: "12",
                  r: "10"
                }),
                createBaseVNode("polyline", { points: "12,6 12,12 16,14" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_24, [
              createBaseVNode("span", _hoisted_25, toDisplayString(stats.pendingApproval), 1),
              createBaseVNode("span", _hoisted_26, toDisplayString(unref(t)("reports.pendingCount")), 1)
            ])
          ]),
          createBaseVNode("div", _hoisted_27, [
            _cache[7] || (_cache[7] = createStaticVNode('<div class="stat-icon expiring" data-v-8a958336><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-8a958336><circle cx="12" cy="12" r="10" data-v-8a958336></circle><line x1="12" y1="8" x2="12" y2="12" data-v-8a958336></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-8a958336></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_28, [
              createBaseVNode("span", _hoisted_29, toDisplayString(stats.expiringSoon), 1),
              createBaseVNode("span", _hoisted_30, toDisplayString(unref(t)("reports.expiringCount")), 1)
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_31, [
          createBaseVNode("div", _hoisted_32, [
            createBaseVNode("div", _hoisted_33, [
              createBaseVNode("h3", null, toDisplayString(unref(t)("reports.currencyBreakdown")), 1),
              createBaseVNode("span", _hoisted_34, toDisplayString(unref(t)("reports.currencyBreakdownTip")), 1)
            ]),
            currencyStats.value.length ? (openBlock(), createElementBlock("div", _hoisted_35, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(currencyStats.value, (item) => {
                return openBlock(), createElementBlock("div", {
                  class: "currency-item",
                  key: item.currency
                }, [
                  createBaseVNode("span", _hoisted_36, toDisplayString(item.currency), 1),
                  createBaseVNode("span", _hoisted_37, toDisplayString(formatCurrencyAmount(item.totalAmount, item.currency)), 1),
                  createBaseVNode("span", _hoisted_38, toDisplayString(unref(t)("reports.contractCountShort", { count: item.count })), 1)
                ]);
              }), 128))
            ])) : (openBlock(), createBlock(_component_el_empty, {
              key: 1,
              description: unref(t)("reports.currencyNoData")
            }, null, 8, ["description"]))
          ])
        ]),
        createBaseVNode("div", _hoisted_39, [
          createBaseVNode("div", _hoisted_40, [
            createBaseVNode("div", _hoisted_41, [
              createBaseVNode("h3", null, toDisplayString(unref(t)("reports.statusDistribution")), 1)
            ]),
            createBaseVNode("div", _hoisted_42, [
              createVNode(unref(src_default), {
                class: "chart",
                option: statusChartOption.value,
                autoresize: ""
              }, null, 8, ["option"])
            ])
          ]),
          createBaseVNode("div", _hoisted_43, [
            createBaseVNode("div", _hoisted_44, [
              createBaseVNode("h3", null, toDisplayString(unref(t)("reports.typeDistribution")), 1)
            ]),
            createBaseVNode("div", _hoisted_45, [
              createVNode(unref(src_default), {
                class: "chart",
                option: typeChartOption.value,
                autoresize: ""
              }, null, 8, ["option"])
            ])
          ]),
          createBaseVNode("div", _hoisted_46, [
            createBaseVNode("div", _hoisted_47, [
              createBaseVNode("h3", null, toDisplayString(unref(t)("reports.trend")), 1)
            ]),
            createBaseVNode("div", _hoisted_48, [
              createVNode(unref(src_default), {
                class: "chart trend-chart",
                option: trendChartOption.value,
                autoresize: ""
              }, null, 8, ["option"])
            ])
          ]),
          createBaseVNode("div", _hoisted_49, [
            createBaseVNode("div", _hoisted_50, [
              createBaseVNode("h3", null, toDisplayString(unref(t)("reports.departmentStatistics")), 1)
            ]),
            createBaseVNode("div", _hoisted_51, [
              createVNode(unref(src_default), {
                class: "chart",
                option: deptChartOption.value,
                autoresize: ""
              }, null, 8, ["option"])
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_52, [
          createBaseVNode("div", _hoisted_53, [
            createBaseVNode("div", _hoisted_54, [
              createBaseVNode("h3", null, toDisplayString(unref(t)("reports.approvalEfficiency")), 1)
            ]),
            createBaseVNode("div", _hoisted_55, [
              createBaseVNode("div", _hoisted_56, [
                createBaseVNode("span", _hoisted_57, toDisplayString(avgTimeText.value), 1),
                createBaseVNode("span", _hoisted_58, toDisplayString(unref(t)("reports.avgApprovalTime")), 1)
              ]),
              createBaseVNode("div", _hoisted_59, [
                createBaseVNode("span", _hoisted_60, toDisplayString(efficiency.todayApproved), 1),
                createBaseVNode("span", _hoisted_61, toDisplayString(unref(t)("reports.todayApproved")), 1)
              ]),
              createBaseVNode("div", _hoisted_62, [
                createBaseVNode("span", _hoisted_63, toDisplayString(efficiency.weekApproved), 1),
                createBaseVNode("span", _hoisted_64, toDisplayString(unref(t)("reports.weekApproved")), 1)
              ]),
              createBaseVNode("div", _hoisted_65, [
                createBaseVNode("span", _hoisted_66, toDisplayString(efficiency.approvalRate) + "%", 1),
                createBaseVNode("span", _hoisted_67, toDisplayString(unref(t)("reports.approvalRate")), 1)
              ])
            ])
          ])
        ])
      ]);
    };
  }
};
const dashboard = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8a958336"]]);
export {
  dashboard as default
};
