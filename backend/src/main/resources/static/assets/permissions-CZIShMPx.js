import { aV as useI18n, m as onMounted, ag as resolveComponent, ah as resolveDirective, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, M as createVNode, O as withCtx, u as unref, V as withDirectives, F as Fragment, ab as renderList, R as normalizeClass, Y as createTextVNode, I as createBlock, X as createCommentVNode, W as resolveDynamicComponent, r as ref } from "./vue-vendor-BdjcYOWI.js";
import { aa as refresh_default, F as search_default, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { a as getRoles, o as getMenuList, g as getUserList, e as getRoleMenus, j as assignMenus } from "./index-XpWbr3VQ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-Bypkg7xv.js";
const _hoisted_1 = { class: "permissions-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "tabs-container" };
const _hoisted_7 = { class: "tab-content" };
const _hoisted_8 = { class: "role-menu-config" };
const _hoisted_9 = { class: "role-list-panel" };
const _hoisted_10 = { class: "panel-header" };
const _hoisted_11 = { class: "panel-title" };
const _hoisted_12 = { class: "role-list" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "role-info" };
const _hoisted_15 = { class: "role-name" };
const _hoisted_16 = { class: "role-code" };
const _hoisted_17 = { class: "menu-permission-panel" };
const _hoisted_18 = { class: "panel-header" };
const _hoisted_19 = { class: "panel-title" };
const _hoisted_20 = {
  key: 0,
  class: "menu-tree-container"
};
const _hoisted_21 = { class: "menu-tree-node" };
const _hoisted_22 = { class: "menu-label" };
const _hoisted_23 = {
  key: 0,
  class: "menu-actions"
};
const _hoisted_24 = {
  key: 1,
  class: "empty-state"
};
const _hoisted_25 = { class: "tab-content" };
const _hoisted_26 = { class: "user-role-config" };
const _hoisted_27 = { class: "user-list-panel" };
const _hoisted_28 = { class: "search-box" };
const _hoisted_29 = { class: "user-list" };
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "user-avatar" };
const _hoisted_32 = { class: "user-info" };
const _hoisted_33 = { class: "user-name" };
const _hoisted_34 = { class: "user-username" };
const _hoisted_35 = { class: "role-assign-panel" };
const _hoisted_36 = { class: "panel-header" };
const _hoisted_37 = { class: "panel-title" };
const _hoisted_38 = {
  key: 0,
  class: "role-check-list"
};
const _hoisted_39 = { class: "role-checkbox-content" };
const _hoisted_40 = { class: "role-name" };
const _hoisted_41 = { class: "role-desc" };
const _hoisted_42 = {
  key: 1,
  class: "empty-state"
};
const _hoisted_43 = { class: "tab-content" };
const _hoisted_44 = { class: "menu-permission-config" };
const _hoisted_45 = { class: "menu-list-panel" };
const _hoisted_46 = { class: "panel-header" };
const _hoisted_47 = { class: "panel-title" };
const _hoisted_48 = { class: "menu-list" };
const _hoisted_49 = { class: "menu-list-item" };
const _hoisted_50 = { class: "permission-detail-panel" };
const _hoisted_51 = { class: "panel-header" };
const _hoisted_52 = { class: "panel-title" };
const _hoisted_53 = {
  key: 0,
  class: "permission-detail"
};
const _hoisted_54 = { class: "menu-info" };
const _hoisted_55 = { class: "permission-roles" };
const _hoisted_56 = { class: "section-title" };
const _hoisted_57 = { class: "role-permission-list" };
const _hoisted_58 = {
  key: 0,
  class: "no-perm"
};
const _hoisted_59 = {
  key: 1,
  class: "empty-state"
};
const _sfc_main = {
  __name: "permissions",
  setup(__props) {
    const { t } = useI18n();
    const activeTab = ref("role-menu");
    const rolesLoading = ref(false);
    const roleList = ref([]);
    const selectedRole = ref(null);
    const menuTree = ref([]);
    const menuTreeRef = ref(null);
    const checkedMenuIds = ref([]);
    const menuPermissions = ref({});
    const usersLoading = ref(false);
    const userList = ref([]);
    const filteredUsers = ref([]);
    const userSearch = ref("");
    const selectedUser = ref(null);
    const userRoleIds = ref([]);
    const menusLoading = ref(false);
    const selectedMenu = ref(null);
    const rolePermissionTable = ref([]);
    const rolePermDialogVisible = ref(false);
    const currentEditRole = ref(null);
    const editPermissions = ref([]);
    const mockRoles = [
      { id: 1, name: "超级管理员", code: "admin", description: "拥有系统所有权限", status: "active" },
      { id: 2, name: "系统管理员", code: "sys_admin", description: "系统配置和用户管理权限", status: "active" },
      { id: 3, name: "部门经理", code: "dept_manager", description: "部门人员和合同审批权限", status: "active" },
      { id: 4, name: "合同管理员", code: "contract_admin", description: "合同创建、编辑和管理权限", status: "active" },
      { id: 5, name: "法务人员", code: "legal", description: "合同法务审核权限", status: "active" },
      { id: 6, name: "财务人员", code: "finance", description: "合同财务审批权限", status: "active" },
      { id: 7, name: "普通员工", code: "user", description: "基本查看和申请权限", status: "active" },
      { id: 8, name: "访客", code: "guest", description: "仅查看权限", status: "inactive" }
    ];
    const mockUsers = [
      { id: 1, name: "张三", username: "zhangsan", department: "技术研发部", roleIds: [1] },
      { id: 2, name: "李四", username: "lisi", department: "市场部", roleIds: [7] },
      { id: 3, name: "王五", username: "wangwu", department: "财务部", roleIds: [6] },
      { id: 4, name: "赵六", username: "zhaoliu", department: "法务部", roleIds: [5] },
      { id: 5, name: "孙七", username: "sunqi", department: "技术研发部", roleIds: [4] },
      { id: 6, name: "周八", username: "zhouba", department: "市场部", roleIds: [7] },
      { id: 7, name: "吴九", username: "wujiu", department: "财务部", roleIds: [6] },
      { id: 8, name: "郑十", username: "zhengshi", department: "技术研发部", roleIds: [2] }
    ];
    const mockMenuData = [
      {
        id: 1,
        name: "工作台",
        type: "page",
        path: "/dashboard",
        component: "dashboard/index",
        icon: "HomeFilled",
        sort: 1,
        status: 1,
        children: []
      },
      {
        id: 2,
        name: "合同管理",
        type: "page",
        path: "/contract",
        component: "contract/list",
        icon: "Document",
        sort: 2,
        status: 1,
        children: [
          { id: 21, name: "合同列表", type: "page", path: "/contract/list", component: "contract/list", icon: "List", sort: 1, status: 1 },
          { id: 22, name: "合同新增", type: "button", permission: "contract:create", sort: 2, status: 1 },
          { id: 23, name: "合同编辑", type: "button", permission: "contract:update", sort: 3, status: 1 },
          { id: 24, name: "合同删除", type: "button", permission: "contract:delete", sort: 4, status: 1 }
        ]
      },
      {
        id: 3,
        name: "审批管理",
        type: "page",
        path: "/approval",
        component: "approval/todo",
        icon: "Checked",
        sort: 3,
        status: 1,
        children: [
          { id: 31, name: "待审批", type: "page", path: "/approval/todo", component: "approval/todo", icon: "Clock", sort: 1, status: 1 },
          { id: 32, name: "已审批", type: "page", path: "/approval/done", component: "approval/done", icon: "CircleCheck", sort: 2, status: 1 }
        ]
      },
      {
        id: 4,
        name: "系统管理",
        type: "page",
        path: "/system",
        component: "system/users",
        icon: "Setting",
        sort: 4,
        status: 1,
        children: [
          { id: 41, name: "用户管理", type: "page", path: "/system/users", component: "system/users", icon: "User", sort: 1, status: 1 },
          { id: 42, name: "角色管理", type: "page", path: "/system/roles", component: "system/roles", icon: "UserFilled", sort: 2, status: 1 },
          { id: 43, name: "部门管理", type: "page", path: "/system/departments", component: "system/departments", icon: "OfficeBuilding", sort: 3, status: 1 },
          { id: 44, name: "菜单管理", type: "page", path: "/system/menus", component: "system/menus", icon: "Menu", sort: 4, status: 1 },
          { id: 45, name: "权限管理", type: "page", path: "/system/permissions", component: "system/permissions", icon: "Lock", sort: 5, status: 1 },
          { id: 46, name: "新增用户", type: "button", permission: "system:user:create", sort: 6, status: 1 },
          { id: 47, name: "编辑用户", type: "button", permission: "system:user:update", sort: 7, status: 1 },
          { id: 48, name: "删除用户", type: "button", permission: "system:user:delete", sort: 8, status: 1 }
        ]
      }
    ];
    const permissionLabels = {
      view: t("system.permissions.permView"),
      create: t("system.permissions.permCreate"),
      update: t("system.permissions.permUpdate"),
      delete: t("system.permissions.permDelete")
    };
    async function loadRoles() {
      var _a;
      rolesLoading.value = true;
      try {
        const res = await getRoles();
        roleList.value = ((_a = res.data) == null ? void 0 : _a.list) || res.data || mockRoles;
      } catch (error) {
        roleList.value = [...mockRoles];
      } finally {
        rolesLoading.value = false;
      }
    }
    async function loadMenus() {
      menusLoading.value = true;
      try {
        const res = await getMenuList();
        menuTree.value = res.data || res || mockMenuData;
      } catch (error) {
        menuTree.value = [...mockMenuData];
      } finally {
        menusLoading.value = false;
      }
    }
    async function loadUsers() {
      var _a;
      usersLoading.value = true;
      try {
        const res = await getUserList();
        const users = ((_a = res.data) == null ? void 0 : _a.list) || res.data || mockUsers;
        userList.value = users.map((u) => {
          var _a2;
          return {
            ...u,
            roleIds: u.roleIds || ((_a2 = u.roles) == null ? void 0 : _a2.map((r) => r.id)) || []
          };
        });
        filteredUsers.value = [...userList.value];
      } catch (error) {
        userList.value = [...mockUsers];
        filteredUsers.value = [...userList.value];
      } finally {
        usersLoading.value = false;
      }
    }
    async function selectRole(role) {
      selectedRole.value = role;
      try {
        const res = await getRoleMenus(role.id);
        const roleMenus = res.data || res || [];
        const getAllMenuIds = (menus) => {
          const ids = [];
          menus.forEach((m) => {
            if (m.menuId) {
              ids.push(m.menuId);
            } else if (m.id) {
              ids.push(m.id);
            }
          });
          return ids;
        };
        checkedMenuIds.value = getAllMenuIds(roleMenus);
        menuPermissions.value = {};
        roleMenus.forEach((m) => {
          const menuId = m.menuId || m.id;
          menuPermissions.value[menuId] = m.permissions || m.actions || ["view"];
        });
      } catch (error) {
        checkedMenuIds.value = [];
        menuPermissions.value = {};
      }
    }
    function handleMenuCheck(data, checked) {
      var _a, _b;
      const checkedKeys = ((_a = menuTreeRef.value) == null ? void 0 : _a.getCheckedKeys()) || [];
      const halfCheckedKeys = ((_b = menuTreeRef.value) == null ? void 0 : _b.getHalfCheckedKeys()) || [];
      checkedMenuIds.value = [...checkedKeys, ...halfCheckedKeys];
      if (checked.checkedKeys.includes(data.id) && !menuPermissions.value[data.id]) {
        menuPermissions.value[data.id] = ["view"];
      }
    }
    function hasChildMenu(data) {
      return data.children && data.children.length > 0;
    }
    async function saveRoleMenus() {
      if (!selectedRole.value) return;
      try {
        const menuData = checkedMenuIds.value.map((menuId) => ({
          menuId,
          permissions: menuPermissions.value[menuId] || ["view"]
        }));
        await assignMenus(selectedRole.value.id, { menus: menuData });
        ElMessage.success(t("system.permissions.saveRoleMenusSuccess"));
      } catch (error) {
        ElMessage.error(t("common.saveFailed"));
      }
    }
    function filterUsers() {
      if (!userSearch.value) {
        filteredUsers.value = [...userList.value];
        return;
      }
      const keyword = userSearch.value.toLowerCase();
      filteredUsers.value = userList.value.filter(
        (u) => {
          var _a, _b;
          return ((_a = u.name) == null ? void 0 : _a.toLowerCase().includes(keyword)) || ((_b = u.username) == null ? void 0 : _b.toLowerCase().includes(keyword));
        }
      );
    }
    function selectUser(user) {
      selectedUser.value = user;
      userRoleIds.value = [...user.roleIds || []];
    }
    async function saveUserRoles() {
      if (!selectedUser.value) return;
      ElMessage.success(t("system.permissions.saveUserRolesSuccess"));
      selectedUser.value.roleIds = [...userRoleIds.value];
    }
    function selectMenu(data) {
      selectedMenu.value = data;
      loadRolePermissions(data.id);
    }
    async function loadRolePermissions(menuId) {
      rolePermissionTable.value = roleList.value.map((role) => ({
        id: role.id,
        name: role.name,
        permissions: menuPermissions.value[menuId] || ["view"]
      }));
    }
    function getPermissionLabel(perm) {
      return permissionLabels[perm] || perm;
    }
    function editRolePermission(row) {
      currentEditRole.value = row;
      editPermissions.value = [...row.permissions || []];
      rolePermDialogVisible.value = true;
    }
    function saveRolePermission() {
      if (currentEditRole.value) {
        currentEditRole.value.permissions = [...editPermissions.value];
        ElMessage.success(t("system.permissions.rolePermissionUpdated"));
      }
      rolePermDialogVisible.value = false;
    }
    onMounted(() => {
      loadRoles();
      loadMenus();
      loadUsers();
    });
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_checkbox_button = resolveComponent("el-checkbox-button");
      const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
      const _component_el_tree = resolveComponent("el-tree");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_checkbox = resolveComponent("el-checkbox");
      const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
      const _component_el_descriptions = resolveComponent("el-descriptions");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _directive_loading = resolveDirective("loading");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("system.permissions.title")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("system.permissions.pageDesc")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createVNode(_component_el_tabs, {
            modelValue: activeTab.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => activeTab.value = $event),
            class: "permission-tabs"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: _ctx.$t("system.permissions.tabRoleMenu"),
                name: "role-menu"
              }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_7, [
                    createBaseVNode("div", _hoisted_8, [
                      createBaseVNode("div", _hoisted_9, [
                        createBaseVNode("div", _hoisted_10, [
                          createBaseVNode("span", _hoisted_11, toDisplayString(_ctx.$t("system.permissions.roleList")), 1),
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: loadRoles
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(refresh_default))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        withDirectives((openBlock(), createElementBlock("div", _hoisted_12, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(roleList.value, (role) => {
                            var _a;
                            return openBlock(), createElementBlock("div", {
                              key: role.id,
                              class: normalizeClass(["role-item", { active: ((_a = selectedRole.value) == null ? void 0 : _a.id) === role.id }]),
                              onClick: ($event) => selectRole(role)
                            }, [
                              createBaseVNode("div", _hoisted_14, [
                                createBaseVNode("span", _hoisted_15, toDisplayString(role.name), 1),
                                createBaseVNode("span", _hoisted_16, toDisplayString(role.code), 1)
                              ]),
                              createVNode(_component_el_tag, {
                                type: role.status === "active" ? "success" : "info",
                                size: "small"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(role.status === "active" ? _ctx.$t("common.enabled") : _ctx.$t("common.disabled")), 1)
                                ]),
                                _: 2
                              }, 1032, ["type"])
                            ], 10, _hoisted_13);
                          }), 128))
                        ])), [
                          [_directive_loading, rolesLoading.value]
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_17, [
                        createBaseVNode("div", _hoisted_18, [
                          createBaseVNode("span", _hoisted_19, toDisplayString(selectedRole.value ? _ctx.$t("system.permissions.roleMenuTitle", { name: selectedRole.value.name }) : _ctx.$t("system.permissions.selectRole")), 1),
                          selectedRole.value ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            type: "primary",
                            onClick: saveRoleMenus
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("system.permissions.saveConfig")), 1)
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        selectedRole.value ? (openBlock(), createElementBlock("div", _hoisted_20, [
                          createVNode(_component_el_tree, {
                            ref_key: "menuTreeRef",
                            ref: menuTreeRef,
                            data: menuTree.value,
                            props: { label: "name", children: "children" },
                            "show-checkbox": "",
                            "node-key": "id",
                            "default-checked-keys": checkedMenuIds.value,
                            "default-expand-all": true,
                            onCheck: handleMenuCheck
                          }, {
                            default: withCtx(({ node, data }) => [
                              createBaseVNode("div", _hoisted_21, [
                                createBaseVNode("span", _hoisted_22, [
                                  data.icon ? (openBlock(), createBlock(_component_el_icon, {
                                    key: 0,
                                    class: "menu-icon"
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(), createBlock(resolveDynamicComponent(data.icon)))
                                    ]),
                                    _: 2
                                  }, 1024)) : createCommentVNode("", true),
                                  createTextVNode(" " + toDisplayString(node.label), 1)
                                ]),
                                checkedMenuIds.value.includes(data.id) ? (openBlock(), createElementBlock("div", _hoisted_23, [
                                  createVNode(_component_el_checkbox_group, {
                                    modelValue: menuPermissions.value[data.id],
                                    "onUpdate:modelValue": ($event) => menuPermissions.value[data.id] = $event,
                                    size: "small"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_el_checkbox_button, { value: "view" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(_ctx.$t("system.permissions.permView")), 1)
                                        ]),
                                        _: 1
                                      }),
                                      data.type !== "page" || hasChildMenu(data) ? (openBlock(), createBlock(_component_el_checkbox_button, {
                                        key: 0,
                                        value: "create"
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(_ctx.$t("system.permissions.permCreate")), 1)
                                        ]),
                                        _: 1
                                      })) : createCommentVNode("", true),
                                      createVNode(_component_el_checkbox_button, { value: "update" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(_ctx.$t("system.permissions.permUpdate")), 1)
                                        ]),
                                        _: 1
                                      }),
                                      createVNode(_component_el_checkbox_button, { value: "delete" }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(_ctx.$t("system.permissions.permDelete")), 1)
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 2
                                  }, 1032, ["modelValue", "onUpdate:modelValue"])
                                ])) : createCommentVNode("", true)
                              ])
                            ]),
                            _: 1
                          }, 8, ["data", "default-checked-keys"])
                        ])) : (openBlock(), createElementBlock("div", _hoisted_24, [
                          createVNode(_component_el_empty, {
                            description: _ctx.$t("system.permissions.selectRoleHint")
                          }, null, 8, ["description"])
                        ]))
                      ])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_tab_pane, {
                label: _ctx.$t("system.permissions.tabUserRole"),
                name: "user-role"
              }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_25, [
                    createBaseVNode("div", _hoisted_26, [
                      createBaseVNode("div", _hoisted_27, [
                        createBaseVNode("div", _hoisted_28, [
                          createVNode(_component_el_input, {
                            modelValue: userSearch.value,
                            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => userSearch.value = $event),
                            placeholder: _ctx.$t("system.permissions.searchUserPlaceholder"),
                            clearable: "",
                            onInput: filterUsers
                          }, {
                            prefix: withCtx(() => [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(search_default))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["modelValue", "placeholder"])
                        ]),
                        withDirectives((openBlock(), createElementBlock("div", _hoisted_29, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(filteredUsers.value, (user) => {
                            var _a, _b;
                            return openBlock(), createElementBlock("div", {
                              key: user.id,
                              class: normalizeClass(["user-item", { active: ((_a = selectedUser.value) == null ? void 0 : _a.id) === user.id }]),
                              onClick: ($event) => selectUser(user)
                            }, [
                              createBaseVNode("div", _hoisted_31, toDisplayString(((_b = user.name) == null ? void 0 : _b.charAt(0)) || "U"), 1),
                              createBaseVNode("div", _hoisted_32, [
                                createBaseVNode("span", _hoisted_33, toDisplayString(user.name), 1),
                                createBaseVNode("span", _hoisted_34, toDisplayString(user.username), 1)
                              ])
                            ], 10, _hoisted_30);
                          }), 128))
                        ])), [
                          [_directive_loading, usersLoading.value]
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_35, [
                        createBaseVNode("div", _hoisted_36, [
                          createBaseVNode("span", _hoisted_37, toDisplayString(selectedUser.value ? _ctx.$t("system.permissions.userRoleTitle", { name: selectedUser.value.name }) : _ctx.$t("system.permissions.selectUser")), 1),
                          selectedUser.value ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            type: "primary",
                            onClick: saveUserRoles
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(_ctx.$t("system.permissions.saveAssignment")), 1)
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        selectedUser.value ? (openBlock(), createElementBlock("div", _hoisted_38, [
                          createVNode(_component_el_checkbox_group, {
                            modelValue: userRoleIds.value,
                            "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => userRoleIds.value = $event)
                          }, {
                            default: withCtx(() => [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(roleList.value, (role) => {
                                return openBlock(), createElementBlock("div", {
                                  key: role.id,
                                  class: "role-checkbox-item"
                                }, [
                                  createVNode(_component_el_checkbox, {
                                    value: role.id,
                                    label: role.id
                                  }, {
                                    default: withCtx(() => [
                                      createBaseVNode("div", _hoisted_39, [
                                        createBaseVNode("span", _hoisted_40, toDisplayString(role.name), 1),
                                        createBaseVNode("span", _hoisted_41, toDisplayString(role.description), 1)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["value", "label"])
                                ]);
                              }), 128))
                            ]),
                            _: 1
                          }, 8, ["modelValue"])
                        ])) : (openBlock(), createElementBlock("div", _hoisted_42, [
                          createVNode(_component_el_empty, {
                            description: _ctx.$t("system.permissions.selectUserHint")
                          }, null, 8, ["description"])
                        ]))
                      ])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_tab_pane, {
                label: _ctx.$t("system.permissions.tabMenuPermission"),
                name: "menu-permission"
              }, {
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_43, [
                    createBaseVNode("div", _hoisted_44, [
                      createBaseVNode("div", _hoisted_45, [
                        createBaseVNode("div", _hoisted_46, [
                          createBaseVNode("span", _hoisted_47, toDisplayString(_ctx.$t("system.permissions.menuList")), 1),
                          createVNode(_component_el_button, {
                            type: "primary",
                            link: "",
                            onClick: loadMenus
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_icon, null, {
                                default: withCtx(() => [
                                  createVNode(unref(refresh_default))
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        withDirectives((openBlock(), createElementBlock("div", _hoisted_48, [
                          createVNode(_component_el_tree, {
                            data: menuTree.value,
                            props: { label: "name", children: "children" },
                            onNodeClick: selectMenu,
                            "node-key": "id",
                            "default-expand-all": ""
                          }, {
                            default: withCtx(({ data }) => [
                              createBaseVNode("div", _hoisted_49, [
                                data.icon ? (openBlock(), createBlock(_component_el_icon, {
                                  key: 0,
                                  class: "menu-icon"
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(data.icon)))
                                  ]),
                                  _: 2
                                }, 1024)) : createCommentVNode("", true),
                                createBaseVNode("span", null, toDisplayString(data.name), 1),
                                createVNode(_component_el_tag, {
                                  size: "small",
                                  type: data.type === "page" ? "primary" : "warning"
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(data.type === "page" ? _ctx.$t("system.permissions.typePage") : _ctx.$t("system.permissions.typeButton")), 1)
                                  ]),
                                  _: 2
                                }, 1032, ["type"])
                              ])
                            ]),
                            _: 1
                          }, 8, ["data"])
                        ])), [
                          [_directive_loading, menusLoading.value]
                        ])
                      ]),
                      createBaseVNode("div", _hoisted_50, [
                        createBaseVNode("div", _hoisted_51, [
                          createBaseVNode("span", _hoisted_52, toDisplayString(selectedMenu.value ? _ctx.$t("system.permissions.menuPermissionTitle", { name: selectedMenu.value.name }) : _ctx.$t("system.permissions.selectMenu")), 1)
                        ]),
                        selectedMenu.value ? (openBlock(), createElementBlock("div", _hoisted_53, [
                          createBaseVNode("div", _hoisted_54, [
                            createVNode(_component_el_descriptions, {
                              column: 2,
                              border: ""
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_el_descriptions_item, {
                                  label: _ctx.$t("system.permissions.menuName")
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedMenu.value.name), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"]),
                                createVNode(_component_el_descriptions_item, {
                                  label: _ctx.$t("system.permissions.menuType")
                                }, {
                                  default: withCtx(() => [
                                    createVNode(_component_el_tag, {
                                      type: selectedMenu.value.type === "page" ? "primary" : "warning",
                                      size: "small"
                                    }, {
                                      default: withCtx(() => [
                                        createTextVNode(toDisplayString(selectedMenu.value.type === "page" ? _ctx.$t("system.permissions.typePage") : _ctx.$t("system.permissions.typeButton")), 1)
                                      ]),
                                      _: 1
                                    }, 8, ["type"])
                                  ]),
                                  _: 1
                                }, 8, ["label"]),
                                selectedMenu.value.path ? (openBlock(), createBlock(_component_el_descriptions_item, {
                                  key: 0,
                                  label: _ctx.$t("system.permissions.routePath")
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedMenu.value.path), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : createCommentVNode("", true),
                                selectedMenu.value.component ? (openBlock(), createBlock(_component_el_descriptions_item, {
                                  key: 1,
                                  label: _ctx.$t("system.permissions.componentPath")
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedMenu.value.component), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : createCommentVNode("", true),
                                selectedMenu.value.permission ? (openBlock(), createBlock(_component_el_descriptions_item, {
                                  key: 2,
                                  label: _ctx.$t("system.permissions.permissionCode")
                                }, {
                                  default: withCtx(() => [
                                    createBaseVNode("code", null, toDisplayString(selectedMenu.value.permission), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"])) : createCommentVNode("", true),
                                createVNode(_component_el_descriptions_item, {
                                  label: _ctx.$t("common.sort")
                                }, {
                                  default: withCtx(() => [
                                    createTextVNode(toDisplayString(selectedMenu.value.sort), 1)
                                  ]),
                                  _: 1
                                }, 8, ["label"])
                              ]),
                              _: 1
                            })
                          ]),
                          createBaseVNode("div", _hoisted_55, [
                            createBaseVNode("div", _hoisted_56, toDisplayString(_ctx.$t("system.permissions.rolePermissions")), 1),
                            createBaseVNode("div", _hoisted_57, [
                              createVNode(_component_el_table, {
                                data: rolePermissionTable.value,
                                border: "",
                                style: { "width": "100%" }
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_table_column, {
                                    prop: "name",
                                    label: _ctx.$t("system.permissions.role"),
                                    width: "150"
                                  }, null, 8, ["label"]),
                                  createVNode(_component_el_table_column, {
                                    label: _ctx.$t("system.permissions.permission")
                                  }, {
                                    default: withCtx(({ row }) => {
                                      var _a;
                                      return [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(row.permissions, (perm) => {
                                          return openBlock(), createBlock(_component_el_tag, {
                                            key: perm,
                                            size: "small",
                                            class: "perm-tag"
                                          }, {
                                            default: withCtx(() => [
                                              createTextVNode(toDisplayString(getPermissionLabel(perm)), 1)
                                            ]),
                                            _: 2
                                          }, 1024);
                                        }), 128)),
                                        !((_a = row.permissions) == null ? void 0 : _a.length) ? (openBlock(), createElementBlock("span", _hoisted_58, toDisplayString(_ctx.$t("system.permissions.noPermission")), 1)) : createCommentVNode("", true)
                                      ];
                                    }),
                                    _: 1
                                  }, 8, ["label"]),
                                  createVNode(_component_el_table_column, {
                                    label: _ctx.$t("common.actions"),
                                    width: "120"
                                  }, {
                                    default: withCtx(({ row }) => [
                                      createVNode(_component_el_button, {
                                        type: "primary",
                                        link: "",
                                        onClick: ($event) => editRolePermission(row)
                                      }, {
                                        default: withCtx(() => [
                                          createTextVNode(toDisplayString(_ctx.$t("common.edit")), 1)
                                        ]),
                                        _: 1
                                      }, 8, ["onClick"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              }, 8, ["data"])
                            ])
                          ])
                        ])) : (openBlock(), createElementBlock("div", _hoisted_59, [
                          createVNode(_component_el_empty, {
                            description: _ctx.$t("system.permissions.selectMenuHint")
                          }, null, 8, ["description"])
                        ]))
                      ])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: rolePermDialogVisible.value,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => rolePermDialogVisible.value = $event),
          title: _ctx.$t("system.permissions.editRolePermission"),
          width: "500px"
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[4] || (_cache[4] = ($event) => rolePermDialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: saveRolePermission
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.confirm")), 1)
              ]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            currentEditRole.value ? (openBlock(), createBlock(_component_el_form, {
              key: 0,
              "label-width": "80px"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("system.permissions.role")
                }, {
                  default: withCtx(() => [
                    createBaseVNode("span", null, toDisplayString(currentEditRole.value.name), 1)
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("system.permissions.permission")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_checkbox_group, {
                      modelValue: editPermissions.value,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => editPermissions.value = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_checkbox, { value: "view" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("system.permissions.permView")), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_checkbox, { value: "create" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("system.permissions.permCreate")), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_checkbox, { value: "update" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("system.permissions.permUpdate")), 1)
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_checkbox, { value: "delete" }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(_ctx.$t("system.permissions.permDelete")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            })) : createCommentVNode("", true)
          ]),
          _: 1
        }, 8, ["modelValue", "title"])
      ]);
    };
  }
};
const permissions = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-f97ff3a2"]]);
export {
  permissions as default
};
