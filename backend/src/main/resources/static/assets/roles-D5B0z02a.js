import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, aW as createStaticVNode, Z as toDisplayString, V as withDirectives, I as createBlock, O as withCtx, M as createVNode, R as normalizeClass, X as createCommentVNode, j as reactive, r as ref } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
import { a as getRoles, b as getAllMenus, e as getRoleMenus, f as deleteRole, h as updateRole, i as createRole, j as assignMenus } from "./index-m57F8j9f.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-CtLw092p.js";
import "./index-Ekw3mdIN.js";
const _hoisted_1 = { class: "roles-page" };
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
const _hoisted_12 = { class: "roles-table" };
const _hoisted_13 = { class: "role-name-cell" };
const _hoisted_14 = { class: "role-name" };
const _hoisted_15 = { class: "action-buttons" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = ["onClick"];
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "pagination-wrapper" };
const _hoisted_20 = {
  key: 0,
  class: "permission-config"
};
const _hoisted_21 = { class: "permission-header" };
const _hoisted_22 = { class: "role-name" };
const _hoisted_23 = { class: "menu-permission-list" };
const _hoisted_24 = { class: "menu-item" };
const _hoisted_25 = { class: "menu-name" };
const _hoisted_26 = {
  key: 0,
  class: "menu-permissions"
};
const _sfc_main = {
  __name: "roles",
  setup(__props) {
    const { t } = useI18n();
    const loading = ref(false);
    const tableData = ref([]);
    const dialogVisible = ref(false);
    const permissionVisible = ref(false);
    const isEdit = ref(false);
    const currentRole = ref(null);
    const treeRef = ref(null);
    const allMenus = ref([]);
    const stats = reactive({
      total: 0,
      active: 0,
      userCount: 0
    });
    const pagination = reactive({
      page: 1,
      size: 10,
      total: 0
    });
    const form = reactive({
      id: null,
      name: "",
      code: "",
      description: "",
      status: "active"
    });
    const selectedMenus = ref([]);
    const menuPermissions = ref({});
    const mockRoles = [
      { id: 1, name: "超级管理员", code: "admin", description: "拥有系统所有权限", userCount: 3, status: "active", createdAt: "2024-01-01" },
      { id: 2, name: "系统管理员", code: "sys_admin", description: "系统配置和用户管理权限", userCount: 5, status: "active", createdAt: "2024-01-15" },
      { id: 3, name: "部门经理", code: "dept_manager", description: "部门人员和合同审批权限", userCount: 12, status: "active", createdAt: "2024-02-01" },
      { id: 4, name: "合同管理员", code: "contract_admin", description: "合同创建、编辑和管理权限", userCount: 8, status: "active", createdAt: "2024-02-10" },
      { id: 5, name: "法务人员", code: "legal", description: "合同法务审核权限", userCount: 6, status: "active", createdAt: "2024-02-15" },
      { id: 6, name: "财务人员", code: "finance", description: "合同财务审批权限", userCount: 4, status: "active", createdAt: "2024-02-20" },
      { id: 7, name: "普通员工", code: "user", description: "基本查看和申请权限", userCount: 120, status: "active", createdAt: "2024-03-01" },
      { id: 8, name: "访客", code: "guest", description: "仅查看权限", userCount: 20, status: "inactive", createdAt: "2024-03-05" }
    ];
    async function fetchData() {
      var _a, _b;
      loading.value = true;
      try {
        const res = await getRoles({ page: pagination.page, size: pagination.size });
        tableData.value = ((_a = res.data) == null ? void 0 : _a.list) || res.data || mockRoles;
        pagination.total = ((_b = res.data) == null ? void 0 : _b.total) || mockRoles.length;
        stats.total = tableData.value.length;
        stats.active = tableData.value.filter((r) => r.status === "active").length;
        stats.userCount = tableData.value.reduce((sum, r) => sum + (r.userCount || 0), 0);
      } catch (error) {
        const start = (pagination.page - 1) * pagination.size;
        const end = start + pagination.size;
        tableData.value = mockRoles.slice(start, end);
        pagination.total = mockRoles.length;
        stats.total = mockRoles.length;
        stats.active = mockRoles.filter((r) => r.status === "active").length;
        stats.userCount = mockRoles.reduce((sum, r) => sum + (r.userCount || 0), 0);
      } finally {
        loading.value = false;
      }
    }
    function handleAdd() {
      isEdit.value = false;
      form.id = null;
      form.name = "";
      form.code = "";
      form.description = "";
      form.status = "active";
      dialogVisible.value = true;
    }
    function handleEdit(row) {
      isEdit.value = true;
      form.id = row.id;
      form.name = row.name;
      form.code = row.code;
      form.description = row.description;
      form.status = row.status;
      dialogVisible.value = true;
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm(`确定删除角色"${row.name}"吗？`, "删除确认", { type: "warning" });
        await deleteRole(row.id);
        ElMessage.success("删除成功");
        fetchData();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("删除失败");
        }
      }
    }
    function handleSubmit() {
      if (!form.name || !form.code) {
        ElMessage.warning("请填写完整信息");
        return;
      }
      const action = isEdit.value ? updateRole : createRole;
      const data = {
        name: form.name,
        code: form.code,
        description: form.description,
        status: form.status
      };
      const request = isEdit.value ? action(form.id, data) : action(data);
      request.then(() => {
        ElMessage.success(isEdit.value ? "修改成功" : "添加成功");
        dialogVisible.value = false;
        fetchData();
      }).catch(() => {
        ElMessage.error(isEdit.value ? "修改失败" : "添加失败");
      });
    }
    function handleMenuCheck(data, checked) {
      var _a;
      const checkedKeys = ((_a = treeRef.value) == null ? void 0 : _a.getCheckedKeys()) || [];
      selectedMenus.value = checkedKeys;
      if (checked.checkedKeys.includes(data.id) && !menuPermissions.value[data.id]) {
        menuPermissions.value[data.id] = ["view"];
      }
    }
    async function handlePermission(row) {
      currentRole.value = row;
      permissionVisible.value = true;
      try {
        const menusRes = await getAllMenus();
        allMenus.value = menusRes.data || menusRes || [];
        const roleMenusRes = await getRoleMenus(row.id);
        const roleMenus = roleMenusRes.data || roleMenusRes || [];
        selectedMenus.value = roleMenus.map((m) => m.menuId || m.id);
        menuPermissions.value = {};
        roleMenus.forEach((m) => {
          menuPermissions.value[m.menuId || m.id] = m.permissions || [];
        });
      } catch (error) {
        ElMessage.error("获取权限数据失败");
      }
    }
    async function handlePermissionSubmit() {
      if (!currentRole.value) return;
      try {
        const menuData = selectedMenus.value.map((menuId) => ({
          menuId,
          permissions: menuPermissions.value[menuId] || ["view"]
        }));
        await assignMenus(currentRole.value.id, { menus: menuData });
        ElMessage.success("权限保存成功");
        permissionVisible.value = false;
      } catch (error) {
        ElMessage.error("权限保存失败");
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
    onMounted(() => {
      fetchData();
    });
    return (_ctx, _cache) => {
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_radio = resolveComponent("el-radio");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_checkbox_button = resolveComponent("el-checkbox-button");
      const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
      const _component_el_tree = resolveComponent("el-tree");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", { class: "page-header" }, [
          _cache[11] || (_cache[11] = createBaseVNode("div", { class: "header-info" }, [
            createBaseVNode("h1", { class: "page-title" }, "角色管理"),
            createBaseVNode("p", { class: "page-desc" }, "管理系统角色和权限配置")
          ], -1)),
          createBaseVNode("button", {
            class: "btn-add",
            onClick: handleAdd
          }, [..._cache[10] || (_cache[10] = [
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
            createTextVNode(" 新增角色 ", -1)
          ])])
        ]),
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            _cache[13] || (_cache[13] = createStaticVNode('<div class="stat-icon total" data-v-8d388d7f><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-8d388d7f><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-8d388d7f></path><circle cx="9" cy="7" r="4" data-v-8d388d7f></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-8d388d7f></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-8d388d7f></path></svg></div>', 1)),
            createBaseVNode("div", _hoisted_4, [
              createBaseVNode("span", _hoisted_5, toDisplayString(stats.total), 1),
              _cache[12] || (_cache[12] = createBaseVNode("span", { class: "stat-label" }, "角色总数", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_6, [
            _cache[15] || (_cache[15] = createBaseVNode("div", { class: "stat-icon active" }, [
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
              _cache[14] || (_cache[14] = createBaseVNode("span", { class: "stat-label" }, "启用角色", -1))
            ])
          ]),
          createBaseVNode("div", _hoisted_9, [
            _cache[17] || (_cache[17] = createStaticVNode('<div class="stat-icon user" data-v-8d388d7f><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-8d388d7f><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" data-v-8d388d7f></path><circle cx="9" cy="7" r="4" data-v-8d388d7f></circle><line x1="19" y1="8" x2="19" y2="14" data-v-8d388d7f></line><line x1="22" y1="11" x2="16" y2="11" data-v-8d388d7f></line></svg></div>', 1)),
            createBaseVNode("div", _hoisted_10, [
              createBaseVNode("span", _hoisted_11, toDisplayString(stats.userCount), 1),
              _cache[16] || (_cache[16] = createBaseVNode("span", { class: "stat-label" }, "用户数量", -1))
            ])
          ])
        ]),
        createBaseVNode("div", _hoisted_12, [
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: tableData.value,
            style: { "width": "100%" },
            "header-cell-style": { background: "#f8fafc", color: "#475569", fontWeight: "600", fontSize: "13px" }
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "name",
                label: "角色名称",
                "min-width": "150"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_13, [
                    createBaseVNode("span", _hoisted_14, toDisplayString(row.name), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "code",
                label: "角色编码",
                width: "150"
              }),
              createVNode(_component_el_table_column, {
                prop: "description",
                label: "描述",
                "min-width": "200",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "userCount",
                label: "用户数",
                width: "100",
                align: "center"
              }),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: "状态",
                width: "100",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("span", {
                    class: normalizeClass(["status-tag", row.status])
                  }, toDisplayString(row.status === "active" ? "启用" : "禁用"), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "createdAt",
                label: "创建时间",
                width: "180"
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "200",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_15, [
                    createBaseVNode("button", {
                      class: "btn-action",
                      onClick: ($event) => handleEdit(row),
                      title: "编辑"
                    }, [..._cache[18] || (_cache[18] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                        createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                      ], -1)
                    ])], 8, _hoisted_16),
                    createBaseVNode("button", {
                      class: "btn-action",
                      onClick: ($event) => handlePermission(row),
                      title: "权限配置"
                    }, [..._cache[19] || (_cache[19] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("rect", {
                          x: "3",
                          y: "11",
                          width: "18",
                          height: "11",
                          rx: "2",
                          ry: "2"
                        }),
                        createBaseVNode("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
                      ], -1)
                    ])], 8, _hoisted_17),
                    createBaseVNode("button", {
                      class: "btn-action delete",
                      onClick: ($event) => handleDelete(row),
                      title: "删除"
                    }, [..._cache[20] || (_cache[20] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("polyline", { points: "3,6 5,6 21,6" }),
                        createBaseVNode("path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
                      ], -1)
                    ])], 8, _hoisted_18)
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ])
        ]),
        createBaseVNode("div", _hoisted_19, [
          createVNode(_component_el_pagination, {
            "current-page": pagination.page,
            "onUpdate:currentPage": _cache[0] || (_cache[0] = ($event) => pagination.page = $event),
            "page-size": pagination.size,
            "onUpdate:pageSize": _cache[1] || (_cache[1] = ($event) => pagination.size = $event),
            total: pagination.total,
            "page-sizes": [10, 20, 50],
            layout: "total, sizes, prev, pager, next, jumper",
            background: "",
            onSizeChange: handleSizeChange,
            onCurrentChange: handleCurrentChange
          }, null, 8, ["current-page", "page-size", "total"])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? "编辑角色" : "新增角色",
          width: "500px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[6] || (_cache[6] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [..._cache[23] || (_cache[23] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSubmit
            }, {
              default: withCtx(() => [..._cache[24] || (_cache[24] = [
                createTextVNode("确定", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: form,
              "label-width": "100px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: "角色名称",
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.name,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.name = $event),
                      placeholder: "请输入角色名称"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "角色编码",
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.code,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.code = $event),
                      placeholder: "请输入角色编码",
                      disabled: isEdit.value
                    }, null, 8, ["modelValue", "disabled"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "描述" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: "请输入描述"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: form.status,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.status = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_radio, { value: "active" }, {
                          default: withCtx(() => [..._cache[21] || (_cache[21] = [
                            createTextVNode("启用", -1)
                          ])]),
                          _: 1
                        }),
                        createVNode(_component_el_radio, { value: "inactive" }, {
                          default: withCtx(() => [..._cache[22] || (_cache[22] = [
                            createTextVNode("禁用", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["model"])
          ]),
          _: 1
        }, 8, ["modelValue", "title"]),
        createVNode(_component_el_dialog, {
          modelValue: permissionVisible.value,
          "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => permissionVisible.value = $event),
          title: "权限配置",
          width: "700px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[8] || (_cache[8] = ($event) => permissionVisible.value = false)
            }, {
              default: withCtx(() => [..._cache[29] || (_cache[29] = [
                createTextVNode("取消", -1)
              ])]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handlePermissionSubmit
            }, {
              default: withCtx(() => [..._cache[30] || (_cache[30] = [
                createTextVNode("保存", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            currentRole.value ? (openBlock(), createElementBlock("div", _hoisted_20, [
              createBaseVNode("div", _hoisted_21, [
                createBaseVNode("span", _hoisted_22, "当前角色：" + toDisplayString(currentRole.value.name), 1)
              ]),
              createBaseVNode("div", _hoisted_23, [
                createVNode(_component_el_tree, {
                  ref_key: "treeRef",
                  ref: treeRef,
                  data: allMenus.value,
                  props: { label: "name", children: "children" },
                  "show-checkbox": "",
                  "node-key": "id",
                  "default-checked-keys": selectedMenus.value,
                  onCheck: handleMenuCheck
                }, {
                  default: withCtx(({ node, data }) => [
                    createBaseVNode("div", _hoisted_24, [
                      createBaseVNode("span", _hoisted_25, toDisplayString(node.label), 1),
                      selectedMenus.value.includes(data.id) ? (openBlock(), createElementBlock("div", _hoisted_26, [
                        createVNode(_component_el_checkbox_group, {
                          modelValue: menuPermissions.value[data.id],
                          "onUpdate:modelValue": ($event) => menuPermissions.value[data.id] = $event,
                          size: "small",
                          onChange: () => {
                          }
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_checkbox_button, { value: "view" }, {
                              default: withCtx(() => [..._cache[25] || (_cache[25] = [
                                createTextVNode("查看", -1)
                              ])]),
                              _: 1
                            }),
                            createVNode(_component_el_checkbox_button, { value: "create" }, {
                              default: withCtx(() => [..._cache[26] || (_cache[26] = [
                                createTextVNode("新增", -1)
                              ])]),
                              _: 1
                            }),
                            createVNode(_component_el_checkbox_button, { value: "update" }, {
                              default: withCtx(() => [..._cache[27] || (_cache[27] = [
                                createTextVNode("编辑", -1)
                              ])]),
                              _: 1
                            }),
                            createVNode(_component_el_checkbox_button, { value: "delete" }, {
                              default: withCtx(() => [..._cache[28] || (_cache[28] = [
                                createTextVNode("删除", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["modelValue", "onUpdate:modelValue"])
                      ])) : createCommentVNode("", true)
                    ])
                  ]),
                  _: 1
                }, 8, ["data", "default-checked-keys"])
              ])
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
};
const roles = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8d388d7f"]]);
export {
  roles as default
};
