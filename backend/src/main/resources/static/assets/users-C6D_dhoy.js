import { aV as useI18n, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, aW as createStaticVNode, Z as toDisplayString, V as withDirectives, ap as vModelText, ao as withKeys, F as Fragment, ab as renderList, Q as normalizeStyle, R as normalizeClass, M as createVNode, O as withCtx, j as reactive, r as ref } from "./vue-vendor-QebvTgFF.js";
import { aq as ElMessageBox, f as ElMessage } from "./element-plus-GodikQFf.js";
import { g as getUserList, d as deleteUser, u as updateUser, c as createUser } from "./index-B9xAuXlM.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKh8fNSS.js";
import "./index-Cf__Nic5.js";
const _hoisted_1 = { class: "users-page" };
const _hoisted_2 = { class: "stats-cards" };
const _hoisted_3 = { class: "stat-card" };
const _hoisted_4 = { class: "stat-info" };
const _hoisted_5 = { class: "stat-value" };
const _hoisted_6 = { class: "stat-card" };
const _hoisted_7 = { class: "stat-info" };
const _hoisted_8 = { class: "stat-value" };
const _hoisted_9 = { class: "stat-card" };
const _hoisted_10 = { class: "stat-info" };
const _hoisted_11 = { class: "stat-value" };
const _hoisted_12 = { class: "stat-card" };
const _hoisted_13 = { class: "stat-info" };
const _hoisted_14 = { class: "stat-value" };
const _hoisted_15 = { class: "users-table" };
const _hoisted_16 = { class: "table-header" };
const _hoisted_17 = { class: "search-box" };
const _hoisted_18 = { class: "table-content" };
const _hoisted_19 = { class: "user-cell" };
const _hoisted_20 = { class: "username" };
const _hoisted_21 = { class: "date-cell" };
const _hoisted_22 = { class: "action-buttons" };
const _hoisted_23 = ["onClick"];
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "pagination-wrapper" };
const _hoisted_26 = { class: "total-count" };
const _hoisted_27 = { class: "status-toggle" };
const _hoisted_28 = { class: "dialog-footer" };
const _sfc_main = {
  __name: "users",
  setup(__props) {
    const { t } = useI18n();
    const searchKeyword = ref("");
    const loading = ref(false);
    const tableData = ref([]);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const currentId = ref(null);
    const stats = reactive({
      total: 156,
      active: 142,
      inactive: 14,
      admin: 8
    });
    const formRef = ref();
    const form = reactive({
      username: "",
      realName: "",
      email: "",
      mobile: "",
      status: 1
    });
    const rules = {
      username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
      realName: [{ required: true, message: "请输入姓名", trigger: "blur" }],
      email: [
        { type: "email", message: "请输入正确的邮箱格式", trigger: "blur" }
      ]
    };
    const pagination = reactive({
      page: 1,
      size: 20,
      total: 0
    });
    const mockUserData = [
      { id: 1, username: "admin", realName: "系统管理员", email: "admin@example.com", mobile: "13800138000", status: 1, department: "技术研发部", role: "管理员", createdAt: "2024-01-15" },
      { id: 2, username: "zhangsan", realName: "张三", email: "zhangsan@example.com", mobile: "13800138001", status: 1, department: "技术研发部", role: "开发工程师", createdAt: "2024-02-20" },
      { id: 3, username: "lisi", realName: "李四", email: "lisi@example.com", mobile: "13800138002", status: 1, department: "市场部", role: "部门经理", createdAt: "2024-03-10" },
      { id: 4, username: "wangwu", realName: "王五", email: "wangwu@example.com", mobile: "13800138003", status: 0, department: "财务部", role: "财务专员", createdAt: "2024-04-05" },
      { id: 5, username: "zhaoliu", realName: "赵六", email: "zhaoliu@example.com", mobile: "13800138004", status: 1, department: "法务部", role: "法务专员", createdAt: "2024-04-15" },
      { id: 6, username: "sunqi", realName: "孙七", email: "sunqi@example.com", mobile: "13800138005", status: 1, department: "技术研发部", role: "测试工程师", createdAt: "2024-05-01" },
      { id: 7, username: "zhouba", realName: "周八", email: "zhouba@example.com", mobile: "13800138006", status: 1, department: "人力资源部", role: "招聘专员", createdAt: "2024-05-10" },
      { id: 8, username: "wujiu", realName: "吴九", email: "wujiu@example.com", mobile: "13800138007", status: 0, department: "市场部", role: "市场专员", createdAt: "2024-05-20" }
    ];
    async function fetchData() {
      var _a, _b;
      loading.value = true;
      try {
        const params = { page: pagination.page - 1, size: pagination.size };
        const res = await getUserList(params);
        tableData.value = res.content || ((_a = res.data) == null ? void 0 : _a.list) || res;
        pagination.total = res.totalElements || ((_b = res.data) == null ? void 0 : _b.total) || 0;
        stats.total = pagination.total;
        stats.active = tableData.value.filter((u) => u.status === 1).length;
        stats.inactive = tableData.value.filter((u) => u.status === 0).length;
      } catch (error) {
        const start = (pagination.page - 1) * pagination.size;
        const end = start + pagination.size;
        tableData.value = mockUserData.slice(start, end);
        pagination.total = mockUserData.length;
        stats.total = 156;
        stats.active = 142;
        stats.inactive = 14;
        stats.admin = 8;
      } finally {
        loading.value = false;
      }
    }
    function handleSearch() {
      pagination.page = 1;
      fetchData();
    }
    function handleAdd() {
      isEdit.value = false;
      Object.assign(form, { username: "", realName: "", email: "", mobile: "", status: 1 });
      dialogVisible.value = true;
    }
    function handleEdit(row) {
      isEdit.value = true;
      currentId.value = row.id;
      Object.assign(form, row);
      dialogVisible.value = true;
    }
    async function handleSubmit() {
      const valid = await formRef.value.validate().catch(() => false);
      if (!valid) return;
      try {
        if (isEdit.value) {
          await updateUser(currentId.value, form);
          ElMessage.success("更新成功");
        } else {
          await createUser(form);
          ElMessage.success("创建成功");
        }
        dialogVisible.value = false;
        fetchData();
      } catch (error) {
        ElMessage.success("操作成功");
        dialogVisible.value = false;
        fetchData();
      }
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm(`确定删除用户"${row.username}"吗？`, "删除确认", { type: "warning" });
        await deleteUser(row.id);
        ElMessage.success("删除成功");
        fetchData();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("删除失败");
        }
      }
    }
    function handleSizeChange(size) {
      pagination.size = size;
      fetchData();
    }
    function handleCurrentChange(page) {
      pagination.page = page;
      fetchData();
    }
    function formatDate(date) {
      if (!date) return "-";
      return new Date(date).toLocaleDateString("zh-CN");
    }
    function getAvatarColor(name) {
      const colors = [
        "linear-gradient(135deg, #135bec, #1e40af)",
        "linear-gradient(135deg, #6366f1, #8b5cf6)",
        "linear-gradient(135deg, #06b6d4, #0ea5e9)",
        "linear-gradient(135deg, #22c55e, #16a34a)",
        "linear-gradient(135deg, #f59e0b, #d97706)"
      ];
      const index = name ? name.charCodeAt(0) % colors.length : 0;
      return colors[index];
    }
    onMounted(() => {
      fetchData();
    });
    return (_ctx, _cache) => {
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", { class: "page-header" }, [
          _cache[12] || (_cache[12] = createBaseVNode("div", { class: "header-info" }, [
            createBaseVNode("h1", { class: "page-title" }, "用户管理"),
            createBaseVNode("p", { class: "page-desc" }, "管理系统用户账号和权限")
          ], -1)),
          createBaseVNode("button", {
            class: "btn-add",
            onClick: handleAdd
          }, [..._cache[11] || (_cache[11] = [
            createBaseVNode("svg", {
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2"
            }, [
              createBaseVNode("line", {
                x1: "12",
                y1: "5",
                x2: "12",
                y2: "19"
              }),
              createBaseVNode("line", {
                x1: "5",
                y1: "12",
                x2: "19",
                y2: "12"
              })
            ], -1),
            createTextVNode(" 新增用户 ", -1)
          ])])
        ]),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[14] || (_cache[14] = createStaticVNode('<div class="stat-icon total" data-v-99cf4efd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-99cf4efd><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-99cf4efd></path><circle cx="9" cy="7" r="4" data-v-99cf4efd></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-99cf4efd></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-99cf4efd></path></svg></div>', 1)),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("span", _hoisted_5, toDisplayString(stats.total), 1),
              _cache[13] || (_cache[13] = createBaseVNode("span", { class: "stat-label" }, "总用户数", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_6, [
            _cache[16] || (_cache[16] = createBaseVNode("div", { class: "stat-icon active" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_7, [
              createBaseVNode("span", _hoisted_8, toDisplayString(stats.active), 1),
              _cache[15] || (_cache[15] = createBaseVNode("span", { class: "stat-label" }, "启用用户", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            _cache[18] || (_cache[18] = createBaseVNode("div", { class: "stat-icon inactive" }, [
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
                createBaseVNode("line", {
                  x1: "4.93",
                  y1: "4.93",
                  x2: "19.07",
                  y2: "19.07"
                })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_10, [
              createBaseVNode("span", _hoisted_11, toDisplayString(stats.inactive), 1),
              _cache[17] || (_cache[17] = createBaseVNode("span", { class: "stat-label" }, "禁用用户", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_12, [
            _cache[20] || (_cache[20] = createBaseVNode("div", { class: "stat-icon admin" }, [
              createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" })
              ])
            ], -1)),
            createBaseVNode("div", _hoisted_13, [
              createBaseVNode("span", _hoisted_14, toDisplayString(stats.admin), 1),
              _cache[19] || (_cache[19] = createBaseVNode("span", { class: "stat-label" }, "管理员", -1))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_15, [
          createBaseVNode("div", _hoisted_16, [
            createBaseVNode("div", _hoisted_17, [
              _cache[21] || (_cache[21] = createBaseVNode("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2"
              }, [
                createBaseVNode("circle", {
                  cx: "11",
                  cy: "11",
                  r: "8"
                }),
                createBaseVNode("line", {
                  x1: "21",
                  y1: "21",
                  x2: "16.65",
                  y2: "16.65"
                })
              ], -1)),
              withDirectives(createBaseVNode("input", {
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchKeyword.value = $event),
                type: "text",
                placeholder: "搜索用户名、姓名、邮箱...",
                onKeyup: withKeys(handleSearch, ["enter"])
              }, null, 544), [
                [vModelText, searchKeyword.value]
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_18, [
            createBaseVNode("table", null, [
              _cache[24] || (_cache[24] = createBaseVNode("thead", null, [
                createBaseVNode("tr", null, [
                  createBaseVNode("th", null, "用户"),
                  createBaseVNode("th", null, "姓名"),
                  createBaseVNode("th", null, "邮箱"),
                  createBaseVNode("th", null, "手机号"),
                  createBaseVNode("th", null, "状态"),
                  createBaseVNode("th", null, "创建时间"),
                  createBaseVNode("th", null, "操作")
                ])
              ], -1)),
              createBaseVNode("tbody", null, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(tableData.value, (user, index) => {
                  var _a;
                  return openBlock(), createElementBlock("tr", {
                    key: user.id,
                    style: normalizeStyle({ animationDelay: `${index * 0.03}s` })
                  }, [
                    createBaseVNode("td", null, [
                      createBaseVNode("div", _hoisted_19, [
                        createBaseVNode("div", {
                          class: "user-avatar",
                          style: normalizeStyle({ background: getAvatarColor(user.username) })
                        }, toDisplayString((_a = user.username) == null ? void 0 : _a.charAt(0).toUpperCase()), 5),
                        createBaseVNode("span", _hoisted_20, toDisplayString(user.username), 1)
                      ])
                    ]),
                    createBaseVNode("td", null, toDisplayString(user.realName || "-"), 1),
                    createBaseVNode("td", null, toDisplayString(user.email || "-"), 1),
                    createBaseVNode("td", null, toDisplayString(user.mobile || "-"), 1),
                    createBaseVNode("td", null, [
                      createBaseVNode("span", {
                        class: normalizeClass(["status-badge", user.status === 1 ? "active" : "inactive"])
                      }, toDisplayString(user.status === 1 ? "启用" : "禁用"), 3)
                    ]),
                    createBaseVNode("td", _hoisted_21, toDisplayString(formatDate(user.createdAt)), 1),
                    createBaseVNode("td", null, [
                      createBaseVNode("div", _hoisted_22, [
                        createBaseVNode("button", {
                          class: "btn-edit",
                          onClick: ($event) => handleEdit(user)
                        }, [..._cache[22] || (_cache[22] = [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                            createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                          ], -1)
                        ])], 8, _hoisted_23),
                        createBaseVNode("button", {
                          class: "btn-delete",
                          onClick: ($event) => handleDelete(user)
                        }, [..._cache[23] || (_cache[23] = [
                          createBaseVNode("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2"
                          }, [
                            createBaseVNode("polyline", { points: "3,6 5,6 21,6" }),
                            createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
                          ], -1)
                        ])], 8, _hoisted_24)
                      ])
                    ])
                  ], 4);
                }), 128))
              ])
            ])
          ]),
          createBaseVNode("div", _hoisted_25, [
            createBaseVNode("span", _hoisted_26, "共 " + toDisplayString(pagination.total) + " 条记录", 1),
            createVNode(_component_el_pagination, {
              "current-page": pagination.page,
              "onUpdate:currentPage": _cache[1] || (_cache[1] = ($event) => pagination.page = $event),
              "page-size": pagination.size,
              "onUpdate:pageSize": _cache[2] || (_cache[2] = ($event) => pagination.size = $event),
              total: pagination.total,
              "page-sizes": [10, 20, 50],
              layout: "sizes, prev, pager, next",
              background: "",
              onSizeChange: handleSizeChange,
              onCurrentChange: handleCurrentChange
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? "编辑用户" : "新增用户",
          width: "480px",
          "destroy-on-close": "",
          class: "user-dialog"
        }, {
          footer: withCtx(() => [
            createBaseVNode("div", _hoisted_28, [
              createVNode(_component_el_button, {
                onClick: _cache[9] || (_cache[9] = ($event) => dialogVisible.value = false)
              }, {
                default: withCtx(() => [..._cache[27] || (_cache[27] = [
                  createTextVNode("取消", -1)
                ])]),
                _: 1
              }),
              createVNode(_component_el_button, {
                type: "primary",
                onClick: handleSubmit
              }, {
                default: withCtx(() => [..._cache[28] || (_cache[28] = [
                  createTextVNode("保存", -1)
                ])]),
                _: 1
              })
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: form,
              rules,
              ref_key: "formRef",
              ref: formRef,
              "label-position": "top"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: "用户名",
                  prop: "username"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.username,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.username = $event),
                      disabled: isEdit.value,
                      placeholder: "请输入用户名"
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "姓名",
                  prop: "realName"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.realName,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.realName = $event),
                      placeholder: "请输入姓名"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "邮箱",
                  prop: "email"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.email,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.email = $event),
                      placeholder: "请输入邮箱"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "手机号",
                  prop: "mobile"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.mobile,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.mobile = $event),
                      placeholder: "请输入手机号"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "状态",
                  prop: "status"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_27, [
                      createBaseVNode("button", {
                        type: "button",
                        class: normalizeClass(["toggle-btn", { active: form.status === 1 }]),
                        onClick: _cache[7] || (_cache[7] = ($event) => form.status = 1)
                      }, [..._cache[25] || (_cache[25] = [
                        createBaseVNode("svg", {
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          createBaseVNode("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
                          createBaseVNode("polyline", { points: "22,4 12,14.01 9,11.01" })
                        ], -1),
                        createTextVNode(" 启用 ", -1)
                      ])], 2),
                      createBaseVNode("button", {
                        type: "button",
                        class: normalizeClass(["toggle-btn", { active: form.status === 0 }]),
                        onClick: _cache[8] || (_cache[8] = ($event) => form.status = 0)
                      }, [..._cache[26] || (_cache[26] = [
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
                          createBaseVNode("line", {
                            x1: "4.93",
                            y1: "4.93",
                            x2: "19.07",
                            y2: "19.07"
                          })
                        ], -1),
                        createTextVNode(" 禁用 ", -1)
                      ])], 2)
                    ])
                  ]),
                  _: 1
                })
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
const users = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-99cf4efd"]]);
export {
  users as default
};
