import { aV as useI18n, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Y as createTextVNode, M as createVNode, O as withCtx, I as createBlock, W as resolveDynamicComponent, X as createCommentVNode, Z as toDisplayString, F as Fragment, ab as renderList, R as normalizeClass, r as ref, j as reactive } from "./vue-vendor-QebvTgFF.js";
import { f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
import { o as getMenuList } from "./index-B9xAuXlM.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./request-DKh8fNSS.js";
import "./index-Cf__Nic5.js";
const _hoisted_1 = { class: "menus-page" };
const _hoisted_2 = { class: "table-container" };
const _hoisted_3 = { class: "menu-name-cell" };
const _hoisted_4 = { key: 0 };
const _hoisted_5 = {
  key: 1,
  class: "perm-code"
};
const _hoisted_6 = { class: "sort-controls" };
const _hoisted_7 = ["onClick", "disabled"];
const _hoisted_8 = { class: "sort-num" };
const _hoisted_9 = ["onClick", "disabled"];
const _hoisted_10 = { class: "action-buttons" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = ["onClick"];
const _hoisted_13 = ["onClick"];
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "icon-select-wrapper" };
const _hoisted_16 = { class: "icon-grid" };
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "icon-name" };
const _hoisted_19 = { class: "permission-config" };
const _hoisted_20 = { class: "perm-tip" };
const _hoisted_21 = { class: "perm-list" };
const _sfc_main = {
  __name: "menus",
  setup(__props) {
    const { t } = useI18n();
    const menuTreeData = ref([]);
    const dialogVisible = ref(false);
    const iconPickerVisible = ref(false);
    const permissionVisible = ref(false);
    const isEdit = ref(false);
    const isRootMenu = ref(false);
    const currentMenu = ref(null);
    const formRef = ref(null);
    const form = reactive({
      id: null,
      parentId: null,
      name: "",
      type: "page",
      path: "",
      component: "",
      permission: "",
      icon: "",
      sort: 0,
      status: 1
    });
    const formRules = {
      name: [{ required: true, message: "请输入菜单名称", trigger: "blur" }],
      path: [{ required: true, message: "请输入路由路径", trigger: "blur" }],
      permission: [{ required: true, message: "请输入权限标识", trigger: "blur" }]
    };
    const iconList = [
      "HomeFilled",
      "User",
      "UserFilled",
      "Setting",
      "Document",
      "Folder",
      "FolderOpened",
      "Files",
      "List",
      "Grid",
      "Menu",
      "MenuFilled",
      "Bell",
      "Message",
      "Search",
      "Lock",
      "Key",
      "Shield",
      "House",
      "OfficeBuilding",
      "School",
      "Calendar",
      "Clock",
      "Star",
      "StarFilled",
      "Heart",
      "HeartFilled",
      "Flag",
      "Location",
      "Phone",
      "Link",
      "Connection",
      "Upload",
      "Download",
      "Edit",
      "Delete",
      "Plus",
      "Minus",
      "Check",
      "Close",
      "Refresh",
      "View",
      "Hide",
      "More",
      "MoreFilled",
      "Tools",
      "Management",
      "DataAnalysis",
      "PieChart",
      "TrendCharts",
      "Monitor",
      "Platform",
      "Histogram",
      "Grid",
      "Operation",
      "Workflow",
      "Ticket",
      "TicketFilled",
      "UserFilled",
      "CreditCard",
      "Wallet",
      "Money",
      "BankCard",
      "Coin",
      "Discount",
      "PriceTag",
      "ShoppingCart",
      "ShoppingCartFull",
      "Box",
      "Present",
      "Medal",
      "Trophy",
      "TrophyBase",
      "First",
      "Top",
      "TopLeft",
      "TopRight",
      "BottomLeft",
      "BottomRight",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "DArrowLeft",
      "DArrowRight",
      "Sort",
      "SortUp",
      "SortDown",
      "Rank",
      "Filter",
      "Select",
      "Done",
      "Info",
      "Warning",
      "CircleCheck",
      "CircleClose",
      "Success",
      "Error",
      "Question",
      "Bulb",
      "Reading",
      "DataLine",
      "TrendCharts",
      "Odometer",
      "Soccer",
      "Basketball",
      "Football",
      "Baseball",
      "WineGlass",
      "GobletFull",
      "Food",
      "Chicken",
      "Dish",
      "DishDot",
      "IceCream",
      "IceCreamRound",
      "IceDrink",
      "Coffee",
      "Tea",
      "Glass",
      "GlassCup",
      "Bowl",
      "Knife",
      "ForkSpoon",
      "Mic",
      "Headset",
      "VideoCamera",
      "Camera",
      "Picture",
      "PictureFilled",
      "PictureRounded",
      "Brush",
      "Crop",
      "Scissor",
      "MagicStick",
      "Pointer",
      "Coordinate",
      "Aim",
      "Position",
      "Ticket",
      "OfficeBuilding",
      "School",
      "House",
      "HomeFilled",
      "Store",
      "Restaurant",
      "Cinema",
      "Bank",
      "Hospital",
      "Post",
      "Guide",
      "Traffic",
      "RoadSign",
      "Bus",
      "Taxi",
      "Truck",
      "Ship",
      "Airplane",
      "Train",
      "Car",
      "Bicycle",
      "Motorcycle",
      "LocationInformation",
      "Place",
      "MapLocation",
      "Compass",
      "Sunrise",
      "Sunny",
      "Moon",
      "Cloudy",
      "PartlyCloudy",
      "CloudyAndSun",
      "Cloud",
      "Lightning",
      "Rainy",
      "Pouring",
      "Drizzling",
      "Windy",
      "NFWindy",
      "TurnOff",
      "SwitchButton",
      "ToggleLeft",
      "ToggleRight",
      "MoonNight",
      "Sunset",
      "Sunrise1",
      "CloudyAndMoon",
      "Moonrise",
      "Moonset"
    ];
    const permissionOptions = ref([
      { value: "view", label: "查看", code: "view", checked: false },
      { value: "add", label: "新增", code: "add", checked: false },
      { value: "edit", label: "编辑", code: "edit", checked: false },
      { value: "delete", label: "删除", code: "delete", checked: false },
      { value: "export", label: "导出", code: "export", checked: false }
    ]);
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
          {
            id: 21,
            name: "合同列表",
            type: "page",
            path: "/contract/list",
            component: "contract/list",
            icon: "List",
            sort: 1,
            status: 1
          },
          {
            id: 22,
            name: "合同编辑",
            type: "button",
            permission: "contract:edit",
            sort: 2,
            status: 1
          },
          {
            id: 23,
            name: "合同删除",
            type: "button",
            permission: "contract:delete",
            sort: 3,
            status: 1
          }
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
          {
            id: 31,
            name: "待审批",
            type: "page",
            path: "/approval/todo",
            component: "approval/todo",
            icon: "Clock",
            sort: 1,
            status: 1
          },
          {
            id: 32,
            name: "已审批",
            type: "page",
            path: "/approval/done",
            component: "approval/done",
            icon: "CircleCheck",
            sort: 2,
            status: 1
          }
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
          {
            id: 41,
            name: "用户管理",
            type: "page",
            path: "/system/users",
            component: "system/users",
            icon: "User",
            sort: 1,
            status: 1
          },
          {
            id: 42,
            name: "角色管理",
            type: "page",
            path: "/system/roles",
            component: "system/roles",
            icon: "UserFilled",
            sort: 2,
            status: 1
          },
          {
            id: 43,
            name: "部门管理",
            type: "page",
            path: "/system/departments",
            component: "system/departments",
            icon: "OfficeBuilding",
            sort: 3,
            status: 1
          },
          {
            id: 44,
            name: "菜单管理",
            type: "page",
            path: "/system/menus",
            component: "system/menus",
            icon: "Menu",
            sort: 4,
            status: 1
          }
        ]
      },
      {
        id: 5,
        name: "AI 助手",
        type: "page",
        path: "/ai-assistant",
        component: "ai-assistant/index",
        icon: "MagicStick",
        sort: 5,
        status: 1,
        children: [
          {
            id: 51,
            name: "智能审查",
            type: "page",
            path: "/ai-assistant/review",
            component: "ai-assistant/review",
            icon: "Search",
            sort: 1,
            status: 1
          },
          {
            id: 52,
            name: "历史记录",
            type: "page",
            path: "/ai-assistant/history",
            component: "ai-assistant/history",
            icon: "Clock",
            sort: 2,
            status: 1
          }
        ]
      }
    ];
    function handleAddRoot() {
      isEdit.value = false;
      isRootMenu.value = true;
      resetForm();
      form.parentId = null;
      dialogVisible.value = true;
    }
    function handleAddChild(parent) {
      isEdit.value = false;
      isRootMenu.value = false;
      resetForm();
      form.parentId = parent.id;
      form.type = "page";
      dialogVisible.value = true;
    }
    function handleEdit(row) {
      isEdit.value = true;
      isRootMenu.value = !row.parentId;
      form.id = row.id;
      form.parentId = row.parentId;
      form.name = row.name;
      form.type = row.type;
      form.path = row.path || "";
      form.component = row.component || "";
      form.permission = row.permission || "";
      form.icon = row.icon || "";
      form.sort = row.sort;
      form.status = row.status;
      dialogVisible.value = true;
    }
    async function handleDelete(row) {
      const hasChildren = row.children && row.children.length > 0;
      const tip = hasChildren ? "该菜单包含子菜单，删除后子菜单也会被删除。" : "";
      try {
        await ElMessageBox.confirm(
          `确定删除菜单"${row.name}"吗？${tip}`,
          "删除确认",
          { type: "warning", confirmButtonText: "确定", cancelButtonText: "取消" }
        );
        ElMessage.success("删除成功");
        loadMenuData();
      } catch {
      }
    }
    function handleStatusChange(row) {
      const statusText = row.status === 1 ? "启用" : "禁用";
      ElMessage.success(`菜单已${statusText}`);
    }
    function handleMoveUp(row) {
      ElMessage.success(`菜单"${row.name}"已上移`);
    }
    function handleMoveDown(row) {
      ElMessage.success(`菜单"${row.name}"已下移`);
    }
    function handlePermission(row) {
      currentMenu.value = row;
      permissionOptions.value = [
        { value: "view", label: "查看", code: "view", checked: false },
        { value: "add", label: "新增", code: "add", checked: false },
        { value: "edit", label: "编辑", code: "edit", checked: false },
        { value: "delete", label: "删除", code: "delete", checked: false },
        { value: "export", label: "导出", code: "export", checked: false }
      ];
      if (row.permissions && row.permissions.length > 0) {
        row.permissions.forEach((p) => {
          const opt = permissionOptions.value.find((o) => o.value === p.code);
          if (opt) {
            opt.checked = true;
            opt.code = p.code;
          }
        });
      }
      permissionVisible.value = true;
    }
    function handlePermissionSubmit() {
      const selectedPerms = permissionOptions.value.filter((p) => p.checked).map((p) => ({ code: p.code, label: p.label }));
      if (selectedPerms.length === 0) {
        ElMessage.warning("请至少选择一个权限");
        return;
      }
      ElMessage.success("权限配置保存成功");
      permissionVisible.value = false;
    }
    function selectIcon(icon) {
      form.icon = icon;
      iconPickerVisible.value = false;
    }
    function handleSubmit() {
      if (!form.name) {
        ElMessage.warning("请填写菜单名称");
        return;
      }
      if (form.type === "page" && !form.path) {
        ElMessage.warning("页面类型菜单请填写路由路径");
        return;
      }
      if (form.type === "button" && !form.permission) {
        ElMessage.warning("按钮类型菜单请填写权限标识");
        return;
      }
      ElMessage.success(isEdit.value ? "修改成功" : "添加成功");
      dialogVisible.value = false;
      loadMenuData();
    }
    function resetForm() {
      form.id = null;
      form.parentId = null;
      form.name = "";
      form.type = "page";
      form.path = "";
      form.component = "";
      form.permission = "";
      form.icon = "";
      form.sort = 0;
      form.status = 1;
    }
    async function loadMenuData() {
      const setSortFlag = (items) => {
        items.forEach((item, index) => {
          item.isFirst = index === 0;
          item.isLast = index === items.length - 1;
          if (item.children && item.children.length > 0) {
            setSortFlag(item.children);
          }
        });
      };
      try {
        const res = await getMenuList();
        const menuData = res.data || res;
        setSortFlag(menuData);
        menuTreeData.value = menuData;
      } catch (error) {
        console.log("使用模拟菜单数据");
        setSortFlag(mockMenuData);
        menuTreeData.value = [...mockMenuData];
      }
    }
    onMounted(() => {
      loadMenuData();
    });
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_switch = resolveComponent("el-switch");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_tree_select = resolveComponent("el-tree-select");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_radio = resolveComponent("el-radio");
      const _component_el_radio_group = resolveComponent("el-radio-group");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_input_number = resolveComponent("el-input-number");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_dialog = resolveComponent("el-dialog");
      const _component_el_checkbox = resolveComponent("el-checkbox");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", { class: "page-header" }, [
          _cache[17] || (_cache[17] = createBaseVNode("div", { class: "header-info" }, [
            createBaseVNode("h1", { class: "page-title" }, "菜单管理"),
            createBaseVNode("p", { class: "page-desc" }, "管理系统菜单结构和权限配置")
          ], -1)),
          createBaseVNode("button", {
            class: "btn-add",
            onClick: handleAddRoot
          }, [..._cache[16] || (_cache[16] = [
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
            createTextVNode(" 新增根菜单 ", -1)
          ])])
        ]),
        createBaseVNode("div", _hoisted_2, [
          createVNode(_component_el_table, {
            data: menuTreeData.value,
            "row-key": "id",
            "tree-props": { children: "children", hasChildren: "hasChildren" },
            "default-expand-all": "",
            border: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "name",
                label: "菜单名称",
                "min-width": "180"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_3, [
                    row.icon ? (openBlock(), createBlock(_component_el_icon, {
                      key: 0,
                      class: "menu-icon"
                    }, {
                      default: withCtx(() => [
                        (openBlock(), createBlock(resolveDynamicComponent(row.icon)))
                      ]),
                      _: 2
                    }, 1024)) : createCommentVNode("", true),
                    createBaseVNode("span", null, toDisplayString(row.name), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "type",
                label: "类型",
                width: "100",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_tag, {
                    type: row.type === "page" ? "primary" : "warning",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(row.type === "page" ? "页面" : "按钮"), 1)
                    ]),
                    _: 2
                  }, 1032, ["type"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "path",
                label: "路由路径",
                "min-width": "150"
              }, {
                default: withCtx(({ row }) => [
                  row.type === "page" ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(row.path || "-"), 1)) : (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(row.permission || "-"), 1))
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "component",
                label: "组件路径",
                "min-width": "150"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(row.component || "-"), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "sort",
                label: "排序",
                width: "80",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_6, [
                    createBaseVNode("button", {
                      class: "sort-btn",
                      onClick: ($event) => handleMoveUp(row),
                      disabled: row.isFirst,
                      title: "上移"
                    }, [..._cache[18] || (_cache[18] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("polyline", { points: "18,15 12,9 6,15" })
                      ], -1)
                    ])], 8, _hoisted_7),
                    createBaseVNode("span", _hoisted_8, toDisplayString(row.sort), 1),
                    createBaseVNode("button", {
                      class: "sort-btn",
                      onClick: ($event) => handleMoveDown(row),
                      disabled: row.isLast,
                      title: "下移"
                    }, [..._cache[19] || (_cache[19] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("polyline", { points: "6,9 12,15 18,9" })
                      ], -1)
                    ])], 8, _hoisted_9)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "status",
                label: "状态",
                width: "80",
                align: "center"
              }, {
                default: withCtx(({ row }) => [
                  createVNode(_component_el_switch, {
                    modelValue: row.status,
                    "onUpdate:modelValue": ($event) => row.status = $event,
                    "active-value": 1,
                    "inactive-value": 0,
                    onChange: ($event) => handleStatusChange(row)
                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "200",
                align: "center",
                fixed: "right"
              }, {
                default: withCtx(({ row }) => [
                  createBaseVNode("div", _hoisted_10, [
                    createBaseVNode("button", {
                      class: "btn-action",
                      onClick: ($event) => handleAddChild(row),
                      title: "新增子菜单"
                    }, [..._cache[20] || (_cache[20] = [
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
                      ], -1)
                    ])], 8, _hoisted_11),
                    createBaseVNode("button", {
                      class: "btn-action",
                      onClick: ($event) => handleEdit(row),
                      title: "编辑"
                    }, [..._cache[21] || (_cache[21] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                        createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                      ], -1)
                    ])], 8, _hoisted_12),
                    row.type === "button" ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "btn-action",
                      onClick: ($event) => handlePermission(row),
                      title: "权限配置"
                    }, [..._cache[22] || (_cache[22] = [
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
                    ])], 8, _hoisted_13)) : createCommentVNode("", true),
                    createBaseVNode("button", {
                      class: "btn-action delete",
                      onClick: ($event) => handleDelete(row),
                      title: "删除"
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
                    ])], 8, _hoisted_14)
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? "编辑菜单" : "新增菜单",
          width: "600px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[11] || (_cache[11] = ($event) => dialogVisible.value = false)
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
                createTextVNode("确定", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => [
            createVNode(_component_el_form, {
              model: form,
              "label-width": "100px",
              rules: formRules,
              ref_key: "formRef",
              ref: formRef
            }, {
              default: withCtx(() => [
                !isRootMenu.value ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 0,
                  label: "父级菜单"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_tree_select, {
                      modelValue: form.parentId,
                      "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.parentId = $event),
                      data: menuTreeData.value,
                      props: { label: "name", value: "id", children: "children" },
                      placeholder: "请选择父级菜单",
                      "check-strictly": "",
                      clearable: "",
                      style: { "width": "100%" }
                    }, null, 8, ["modelValue", "data"])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode(_component_el_form_item, {
                  label: "菜单类型",
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_radio_group, {
                      modelValue: form.type,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.type = $event)
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_radio, { value: "page" }, {
                          default: withCtx(() => [..._cache[24] || (_cache[24] = [
                            createTextVNode("页面", -1)
                          ])]),
                          _: 1
                        }),
                        createVNode(_component_el_radio, { value: "button" }, {
                          default: withCtx(() => [..._cache[25] || (_cache[25] = [
                            createTextVNode("按钮", -1)
                          ])]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, {
                  label: "菜单名称",
                  prop: "name"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.name,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.name = $event),
                      placeholder: "请输入菜单名称"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                form.type === "page" ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 1,
                  label: "路由路径",
                  prop: "path"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.path,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.path = $event),
                      placeholder: "请输入路由路径，如：/system/users"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                form.type === "page" ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 2,
                  label: "组件路径"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.component,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.component = $event),
                      placeholder: "请输入组件路径，如：system/users"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                form.type === "button" ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 3,
                  label: "权限标识",
                  prop: "permission"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.permission,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.permission = $event),
                      placeholder: "请输入权限标识，如：system:user:add"
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                form.type === "page" ? (openBlock(), createBlock(_component_el_form_item, {
                  key: 4,
                  label: "图标"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_15, [
                      createVNode(_component_el_input, {
                        modelValue: form.icon,
                        "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.icon = $event),
                        placeholder: "点击选择图标",
                        readonly: "",
                        onClick: _cache[7] || (_cache[7] = ($event) => iconPickerVisible.value = true)
                      }, {
                        prefix: withCtx(() => [
                          form.icon ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                            default: withCtx(() => [
                              (openBlock(), createBlock(resolveDynamicComponent(form.icon)))
                            ]),
                            _: 1
                          })) : createCommentVNode("", true)
                        ]),
                        _: 1
                      }, 8, ["modelValue"]),
                      createVNode(_component_el_button, {
                        onClick: _cache[8] || (_cache[8] = ($event) => iconPickerVisible.value = true)
                      }, {
                        default: withCtx(() => [..._cache[26] || (_cache[26] = [
                          createTextVNode("选择图标", -1)
                        ])]),
                        _: 1
                      })
                    ])
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                createVNode(_component_el_form_item, {
                  label: "排序",
                  prop: "sort"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input_number, {
                      modelValue: form.sort,
                      "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => form.sort = $event),
                      min: 0,
                      max: 999
                    }, null, 8, ["modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_form_item, { label: "状态" }, {
                  default: withCtx(() => [
                    createVNode(_component_el_switch, {
                      modelValue: form.status,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => form.status = $event),
                      "active-value": 1,
                      "inactive-value": 0,
                      "active-text": "启用",
                      "inactive-text": "禁用"
                    }, null, 8, ["modelValue"])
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
          modelValue: iconPickerVisible.value,
          "onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => iconPickerVisible.value = $event),
          title: "选择图标",
          width: "600px",
          "destroy-on-close": ""
        }, {
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_16, [
              (openBlock(), createElementBlock(Fragment, null, renderList(iconList, (icon) => {
                return createBaseVNode("div", {
                  key: icon,
                  class: normalizeClass(["icon-item", { active: form.icon === icon }]),
                  onClick: ($event) => selectIcon(icon)
                }, [
                  createVNode(_component_el_icon, { size: 24 }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(icon)))
                    ]),
                    _: 2
                  }, 1024),
                  createBaseVNode("span", _hoisted_18, toDisplayString(icon), 1)
                ], 10, _hoisted_17);
              }), 64))
            ])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_dialog, {
          modelValue: permissionVisible.value,
          "onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => permissionVisible.value = $event),
          title: "权限配置",
          width: "500px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[14] || (_cache[14] = ($event) => permissionVisible.value = false)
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
                createTextVNode("确定", -1)
              ])]),
              _: 1
            })
          ]),
          default: withCtx(() => {
            var _a;
            return [
              createBaseVNode("div", _hoisted_19, [
                createBaseVNode("p", _hoisted_20, "当前菜单：" + toDisplayString((_a = currentMenu.value) == null ? void 0 : _a.name), 1),
                createBaseVNode("div", _hoisted_21, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(permissionOptions.value, (perm) => {
                    return openBlock(), createElementBlock("div", {
                      key: perm.value,
                      class: "perm-item"
                    }, [
                      createVNode(_component_el_checkbox, {
                        modelValue: perm.checked,
                        "onUpdate:modelValue": ($event) => perm.checked = $event,
                        label: perm.label,
                        "true-label": perm.value
                      }, null, 8, ["modelValue", "onUpdate:modelValue", "label", "true-label"]),
                      perm.checked ? (openBlock(), createBlock(_component_el_input, {
                        key: 0,
                        modelValue: perm.code,
                        "onUpdate:modelValue": ($event) => perm.code = $event,
                        placeholder: "权限码",
                        size: "small",
                        style: { "width": "180px", "margin-left": "12px" }
                      }, null, 8, ["modelValue", "onUpdate:modelValue"])) : createCommentVNode("", true)
                    ]);
                  }), 128))
                ])
              ])
            ];
          }),
          _: 1
        }, 8, ["modelValue"])
      ]);
    };
  }
};
const menus = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8cc67c78"]]);
export {
  menus as default
};
