import { aX as useRoute, d as watch, ag as resolveComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, F as Fragment, ab as renderList, I as createBlock, W as resolveDynamicComponent, X as createCommentVNode, P as createBaseVNode, Z as toDisplayString, R as normalizeClass, c as computed, aV as useI18n, aU as useRouter, m as onMounted, a2 as onUnmounted, aW as createStaticVNode, Y as createTextVNode, u as unref, Q as normalizeStyle, $ as Transition, r as ref } from "./vue-vendor-QebvTgFF.js";
import { u as useAuthStore, a as useThemeStore } from "./index-Cf__Nic5.js";
import { o as odometer_default, h as camera_default, i as headset_default, m as microphone_default, v as video_camera_default, p as picture_default, l as link_default, j as message_default, k as phone_default, n as location_default, s as star_filled_default, q as star_default, r as close_default, t as check_default, u as question_filled_default, w as info_filled_default, x as warning_default, y as view_default, z as upload_default, A as download_default, B as plus_default, C as delete_default, D as edit_default, F as search_default, G as bell_default, H as timer_default, I as calendar_default, J as monitor_default, K as coin_default, L as data_line_default, M as grid_default, N as house_default, O as files_default, P as menu_default, Q as key_default, R as user_filled_default, S as user_default, T as setting_default, U as trend_charts_default, V as magic_stick_default, W as circle_check_default, X as document_copy_default, Y as document_default, Z as operation_default, _ as data_analysis_default, $ as reading_default, a0 as tools_default, a1 as tickets_default, a2 as lock_default, a3 as office_building_default, a4 as clock_default, a5 as aim_default, a6 as data_board_default, a7 as paperclip_default, a8 as circle_check_filled_default, a9 as success_filled_default, aa as refresh_default, ab as video_play_default, ac as circle_close_default, ad as switch_default, ae as avatar_default, af as folder_opened_default, ag as histogram_default, ah as chat_dot_round_default, ai as cpu_default, aj as list_default, ak as folder_default, al as connection_default, am as copy_document_default, an as arrow_down_default, f as ElMessage } from "./element-plus-GodikQFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _imports_0 = "/logo.png";
const _hoisted_1$1 = { class: "menu-title" };
const _hoisted_2$1 = { class: "menu-title" };
const _hoisted_3$1 = { class: "menu-title" };
const _hoisted_4$1 = { class: "menu-title" };
const _hoisted_5$1 = { class: "menu-title" };
const _sfc_main$1 = {
  __name: "SidebarMenu",
  props: {
    collapsed: {
      type: Boolean,
      default: false
    }
  },
  emits: ["menu-click"],
  setup(__props, { emit: __emit }) {
    const route = useRoute();
    const authStore = useAuthStore();
    const iconMap = {
      "Odometer": odometer_default,
      "Document": document_default,
      "CircleCheck": circle_check_default,
      "DataAnalysis": data_analysis_default,
      "CopyDocument": copy_document_default,
      "Connection": connection_default,
      "Setting": setting_default,
      "MagicStick": magic_stick_default,
      "Grid": grid_default,
      "Folder": folder_default,
      "List": list_default,
      "Key": key_default,
      "User": user_default,
      "Menu": menu_default,
      "DocumentCopy": document_copy_default,
      "Tools": tools_default,
      "Check": check_default,
      "Operation": operation_default,
      "House": house_default,
      "Monitor": monitor_default,
      "Cpu": cpu_default,
      "ChatDotRound": chat_dot_round_default,
      "Bell": bell_default,
      "Calendar": calendar_default,
      "Timer": timer_default,
      "Coin": coin_default,
      "TrendCharts": trend_charts_default,
      "Histogram": histogram_default,
      "DataLine": data_line_default,
      "Files": files_default,
      "FolderOpened": folder_opened_default,
      "UserFilled": user_filled_default,
      "Avatar": avatar_default,
      "Switch": switch_default,
      "CircleClose": circle_close_default,
      "VideoPlay": video_play_default,
      "Edit": edit_default,
      "Delete": delete_default,
      "View": view_default,
      "Plus": plus_default,
      "Search": search_default,
      "Refresh": refresh_default,
      "Download": download_default,
      "Upload": upload_default,
      "Close": close_default,
      "Warning": warning_default,
      "InfoFilled": info_filled_default,
      "SuccessFilled": success_filled_default,
      "CircleCheckFilled": circle_check_filled_default,
      "QuestionFilled": question_filled_default,
      "Star": star_default,
      "StarFilled": star_filled_default,
      "Location": location_default,
      "Phone": phone_default,
      "Message": message_default,
      "Mail": message_default,
      "Link": link_default,
      "Paperclip": paperclip_default,
      "Picture": picture_default,
      "VideoCamera": video_camera_default,
      "Microphone": microphone_default,
      "Headset": headset_default,
      "CameraOutlined": camera_default,
      "GridIcon": grid_default,
      "Clock": clock_default,
      "Lock": lock_default,
      "Reading": reading_default,
      "OfficeBuilding": office_building_default,
      "Tickets": tickets_default,
      "Aim": aim_default,
      "DataBoard": data_board_default,
      "ScanOutlined": aim_default,
      "HistoryOutlined": clock_default,
      "ApartmentOutlined": office_building_default,
      "LockOutlined": lock_default,
      "IdcardOutlined": tickets_default,
      "FileSearchOutlined": search_default,
      "ToolOutlined": tools_default,
      "BookOutlined": reading_default,
      "FormOutlined": edit_default,
      "dashboard": odometer_default,
      "document": document_default,
      "approval": circle_check_default,
      "chart": data_analysis_default,
      "template": document_copy_default,
      "workflow": operation_default,
      "setting": setting_default,
      "ai": magic_stick_default,
      "system": setting_default,
      "users": user_default,
      "roles": key_default,
      "permissions": key_default,
      "departments": house_default,
      "posts": user_filled_default,
      "menus": menu_default,
      "logs": document_default,
      "config": setting_default,
      "DashboardOutlined": odometer_default,
      "FileTextOutlined": document_default,
      "CopyOutlined": document_copy_default,
      "CheckCircleOutlined": circle_check_default,
      "RobotOutlined": magic_stick_default,
      "BarChartOutlined": trend_charts_default,
      "SettingOutlined": setting_default,
      "UserOutlined": user_default,
      "TeamOutlined": user_filled_default,
      "SafetyOutlined": key_default,
      "MenuOutlined": menu_default,
      "FileOutlined": files_default,
      "HomeOutlined": house_default,
      "AppstoreOutlined": grid_default,
      "LineChartOutlined": data_line_default,
      "PieChartOutlined": coin_default,
      "DesktopOutlined": monitor_default,
      "CalendarOutlined": calendar_default,
      "ClockCircleOutlined": timer_default,
      "BellOutlined": bell_default,
      "SearchOutlined": search_default,
      "EditOutlined": edit_default,
      "DeleteOutlined": delete_default,
      "PlusOutlined": plus_default,
      "DownloadOutlined": download_default,
      "UploadOutlined": upload_default,
      "EyeOutlined": view_default,
      "WarningOutlined": warning_default,
      "InfoOutlined": info_filled_default,
      "QuestionCircleOutlined": question_filled_default,
      "CheckOutlined": check_default,
      "CloseOutlined": close_default,
      "StarOutlined": star_default,
      "HeartOutlined": star_filled_default,
      "LocationOutlined": location_default,
      "PhoneOutlined": phone_default,
      "MailOutlined": message_default,
      "LinkOutlined": link_default,
      "PictureOutlined": picture_default,
      "VideoCameraOutlined": video_camera_default,
      "MicrophoneOutlined": microphone_default,
      "HeadsetOutlined": headset_default,
      "CameraOutlined": camera_default
    };
    const getIcon = (iconName) => {
      if (!iconName) return odometer_default;
      return iconMap[iconName] || iconMap[iconName.toLowerCase()] || odometer_default;
    };
    const activeMenu = computed(() => route.path);
    const userMenus = computed(() => {
      var _a;
      const menus = ((_a = authStore.userInfo) == null ? void 0 : _a.menus) || [];
      console.log("[SidebarMenu] userMenus:", menus.length, "menus");
      return menus;
    });
    const hasMenuPermission = (menu) => {
      var _a;
      const permissions = ((_a = authStore.userInfo) == null ? void 0 : _a.permissions) || [];
      if (permissions.includes("*")) {
        return true;
      }
      if (!menu.permission) {
        return true;
      }
      const requiredPermission = menu.permission;
      if (requiredPermission) {
        if (Array.isArray(requiredPermission)) {
          return requiredPermission.some((perm) => permissions.includes(perm));
        }
        return permissions.includes(requiredPermission);
      }
      return true;
    };
    const visibleMenus = computed(() => {
      var _a;
      const menus = userMenus.value;
      const permissions = ((_a = authStore.userInfo) == null ? void 0 : _a.permissions) || [];
      const hasAllPermissions = permissions.includes("*");
      const filterMenus = (menuList) => {
        return menuList.filter((menu) => menu.type === "page" && menu.visible !== false).filter((menu) => hasAllPermissions || hasMenuPermission(menu)).map((menu) => {
          if (menu.children && menu.children.length > 0) {
            const filteredChildren = filterMenus(menu.children);
            return { ...menu, children: filteredChildren };
          }
          return menu;
        }).filter((menu) => {
          if (menu.children && menu.children.length === 0) {
            delete menu.children;
          }
          return true;
        });
      };
      return filterMenus(menus);
    });
    const defaultOpeneds = computed(() => {
      const currentPath = route.path;
      const opens = [];
      const findParentMenus = (menus, parentPath = "") => {
        for (const menu of menus) {
          if (menu.path === currentPath) {
            if (parentPath) {
              opens.push(parentPath);
            }
            return true;
          }
          if (menu.children && menu.children.length > 0) {
            if (findParentMenus(menu.children, menu.path || menu.name)) {
              opens.push(menu.path || menu.name);
              return true;
            }
          }
        }
        return false;
      };
      findParentMenus(visibleMenus.value);
      return opens;
    });
    watch(() => route.path, (newPath) => {
    }, { immediate: true });
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_menu_item = resolveComponent("el-menu-item");
      const _component_el_sub_menu = resolveComponent("el-sub-menu");
      const _component_el_menu = resolveComponent("el-menu");
      const _component_el_scrollbar = resolveComponent("el-scrollbar");
      return openBlock(), createElementBlock("nav", {
        class: normalizeClass(["sidebar-menu", { "collapsed": __props.collapsed }])
      }, [
        createVNode(_component_el_scrollbar, { "wrap-class": "scrollbar-wrapper" }, {
          default: withCtx(() => [
            createVNode(_component_el_menu, {
              "default-active": activeMenu.value,
              "default-openeds": defaultOpeneds.value,
              router: true,
              class: "sidebar-el-menu",
              collapse: __props.collapsed,
              "background-color": "transparent",
              "text-color": "#475569",
              "active-text-color": "#135bec",
              "unique-opened": false
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(visibleMenus.value, (menu) => {
                  return openBlock(), createElementBlock(Fragment, {
                    key: menu.path || menu.name
                  }, [
                    menu.children && menu.children.length > 0 ? (openBlock(), createBlock(_component_el_sub_menu, {
                      index: menu.path || menu.name,
                      key: menu.path || menu.name
                    }, {
                      title: withCtx(() => [
                        menu.icon ? (openBlock(), createBlock(_component_el_icon, {
                          key: 0,
                          class: "menu-icon"
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock(resolveDynamicComponent(getIcon(menu.icon))))
                          ]),
                          _: 2
                        }, 1024)) : createCommentVNode("", true),
                        createBaseVNode("span", _hoisted_1$1, toDisplayString(menu.name), 1)
                      ]),
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(menu.children, (child) => {
                          return openBlock(), createElementBlock(Fragment, {
                            key: child.path
                          }, [
                            child.children && child.children.length > 0 ? (openBlock(), createBlock(_component_el_sub_menu, {
                              index: child.path,
                              key: child.path
                            }, {
                              title: withCtx(() => [
                                child.icon ? (openBlock(), createBlock(_component_el_icon, {
                                  key: 0,
                                  class: "menu-icon"
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(getIcon(child.icon))))
                                  ]),
                                  _: 2
                                }, 1024)) : createCommentVNode("", true),
                                createBaseVNode("span", _hoisted_2$1, toDisplayString(child.name), 1)
                              ]),
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(child.children, (grandchild) => {
                                  return openBlock(), createBlock(_component_el_menu_item, {
                                    key: grandchild.path,
                                    index: grandchild.path
                                  }, {
                                    title: withCtx(() => [
                                      createBaseVNode("span", _hoisted_3$1, toDisplayString(grandchild.name), 1)
                                    ]),
                                    default: withCtx(() => [
                                      grandchild.icon ? (openBlock(), createBlock(_component_el_icon, {
                                        key: 0,
                                        class: "menu-icon"
                                      }, {
                                        default: withCtx(() => [
                                          (openBlock(), createBlock(resolveDynamicComponent(getIcon(grandchild.icon))))
                                        ]),
                                        _: 2
                                      }, 1024)) : createCommentVNode("", true)
                                    ]),
                                    _: 2
                                  }, 1032, ["index"]);
                                }), 128))
                              ]),
                              _: 2
                            }, 1032, ["index"])) : (openBlock(), createBlock(_component_el_menu_item, {
                              index: child.path,
                              key: child.path
                            }, {
                              title: withCtx(() => [
                                createBaseVNode("span", _hoisted_4$1, toDisplayString(child.name), 1)
                              ]),
                              default: withCtx(() => [
                                child.icon ? (openBlock(), createBlock(_component_el_icon, {
                                  key: 0,
                                  class: "menu-icon"
                                }, {
                                  default: withCtx(() => [
                                    (openBlock(), createBlock(resolveDynamicComponent(getIcon(child.icon))))
                                  ]),
                                  _: 2
                                }, 1024)) : createCommentVNode("", true)
                              ]),
                              _: 2
                            }, 1032, ["index"]))
                          ], 64);
                        }), 128))
                      ]),
                      _: 2
                    }, 1032, ["index"])) : (openBlock(), createBlock(_component_el_menu_item, {
                      index: menu.path,
                      key: menu.path
                    }, {
                      title: withCtx(() => [
                        createBaseVNode("span", _hoisted_5$1, toDisplayString(menu.name), 1)
                      ]),
                      default: withCtx(() => [
                        menu.icon ? (openBlock(), createBlock(_component_el_icon, {
                          key: 0,
                          class: "menu-icon"
                        }, {
                          default: withCtx(() => [
                            (openBlock(), createBlock(resolveDynamicComponent(getIcon(menu.icon))))
                          ]),
                          _: 2
                        }, 1024)) : createCommentVNode("", true)
                      ]),
                      _: 2
                    }, 1032, ["index"]))
                  ], 64);
                }), 128))
              ]),
              _: 1
            }, 8, ["default-active", "default-openeds", "collapse"])
          ]),
          _: 1
        })
      ], 2);
    };
  }
};
const SidebarMenu = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-87e6dfa8"]]);
const _hoisted_1 = { class: "sidebar-header" };
const _hoisted_2 = ["title"];
const _hoisted_3 = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_4 = {
  key: 0,
  points: "9,18 15,12 9,6"
};
const _hoisted_5 = {
  key: 1,
  points: "15,18 9,12 15,6"
};
const _hoisted_6 = { class: "main-content" };
const _hoisted_7 = { class: "main-header sticky-header" };
const _hoisted_8 = { class: "header-left" };
const _hoisted_9 = { class: "page-title" };
const _hoisted_10 = { class: "breadcrumb" };
const _hoisted_11 = { class: "breadcrumb-current" };
const _hoisted_12 = { class: "header-right" };
const _hoisted_13 = { class: "header-btn relative" };
const _hoisted_14 = {
  key: 0,
  class: "notification-dot"
};
const _hoisted_15 = { class: "notification-panel" };
const _hoisted_16 = { class: "notification-header" };
const _hoisted_17 = { class: "notification-list" };
const _hoisted_18 = {
  key: 0,
  class: "notification-empty"
};
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "notification-item-title" };
const _hoisted_21 = { class: "notification-item-content" };
const _hoisted_22 = { class: "notification-item-time" };
const _hoisted_23 = { class: "notification-footer" };
const _hoisted_24 = { class: "theme-switcher" };
const _hoisted_25 = { class: "theme-name" };
const _hoisted_26 = { class: "header-user" };
const _hoisted_27 = ["src"];
const _hoisted_28 = { key: 1 };
const _hoisted_29 = { class: "user-name-top" };
const _hoisted_30 = { class: "page-content" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();
    const authStore = useAuthStore();
    const themeStore = useThemeStore();
    const sidebarCollapsed = ref(false);
    const mobileMenuOpen = ref(false);
    const isMobile = ref(false);
    function checkMobile() {
      isMobile.value = window.innerWidth <= 768;
      if (!isMobile.value) {
        mobileMenuOpen.value = false;
      }
    }
    function toggleSidebar() {
      if (isMobile.value) {
        mobileMenuOpen.value = !mobileMenuOpen.value;
      } else {
        sidebarCollapsed.value = !sidebarCollapsed.value;
      }
    }
    function toggleMobileMenu() {
      mobileMenuOpen.value = !mobileMenuOpen.value;
    }
    function closeMobileMenu() {
      mobileMenuOpen.value = false;
    }
    onMounted(() => {
      checkMobile();
      window.addEventListener("resize", checkMobile);
    });
    onUnmounted(() => {
      window.removeEventListener("resize", checkMobile);
    });
    const userInfo = computed(() => authStore.userInfo);
    const userInitial = computed(() => {
      const name = userInfo.value.realName || userInfo.value.username || "A";
      return name.charAt(0).toUpperCase();
    });
    const notifications = ref([
      { id: 1, title: "合同审批提醒", content: "您有待审批的合同需要处理", time: "10分钟前", read: false, link: "/approval/todo" },
      { id: 2, title: "合同到期提醒", content: "3份合同即将到期", time: "1小时前", read: false, link: "/contracts?status=expiring" },
      { id: 3, title: "系统通知", content: "系统将于今晚22:00进行维护", time: "昨天", read: true, link: "/system" }
    ]);
    const unreadCount = computed(() => notifications.value.filter((n) => !n.read).length);
    const markAllRead = () => {
      notifications.value.forEach((n) => n.read = true);
    };
    const handleNotificationClick = (item) => {
      item.read = true;
      if (item.link) {
        router.push(item.link);
      }
    };
    const pageTitle = computed(() => {
      const path = route.path;
      if (path.startsWith("/contracts")) return t("menu.contracts");
      if (path.startsWith("/dashboard")) return t("menu.dashboard");
      if (path.startsWith("/reports")) return t("menu.reports");
      if (path.startsWith("/templates")) return t("menu.templates");
      if (path.startsWith("/system")) return t("menu.system");
      if (path.startsWith("/approval")) return t("menu.approval");
      if (path.startsWith("/ai")) return t("menu.aiAssistant");
      if (path.startsWith("/workflow")) return t("menu.workflow");
      return t("menu.dashboard");
    });
    async function handleLogout() {
      await authStore.logout();
      router.push("/login");
    }
    function handleCommand(command) {
      switch (command) {
        case "profile":
          router.push("/profile");
          break;
        case "logout":
          handleLogout();
          break;
      }
    }
    function handleThemeChange(themeName) {
      themeStore.setTheme(themeName);
      ElMessage.success(`主题已切换为：${themeName}`);
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      const _component_el_popover = resolveComponent("el-popover");
      const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
      const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
      const _component_el_dropdown = resolveComponent("el-dropdown");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createElementBlock("div", {
        class: normalizeClass(["app-layout", { "sidebar-collapsed": sidebarCollapsed.value, "mobile-open": mobileMenuOpen.value }])
      }, [
        mobileMenuOpen.value ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: "sidebar-overlay",
          onClick: closeMobileMenu
        })) : createCommentVNode("", true),
        createBaseVNode("aside", {
          class: normalizeClass(["sidebar", { collapsed: sidebarCollapsed.value, "mobile-open": mobileMenuOpen.value }])
        }, [
          createBaseVNode("div", _hoisted_1, [
            createBaseVNode("div", {
              class: normalizeClass(["logo", { "logo-hidden": sidebarCollapsed.value }])
            }, [..._cache[0] || (_cache[0] = [
              createStaticVNode('<div class="logo-icon" data-v-209aaeaf><img src="' + _imports_0 + '" alt="logo" data-v-209aaeaf></div><div class="logo-text" data-v-209aaeaf><h1 class="logo-title" data-v-209aaeaf>合同管理</h1><p class="logo-subtitle" data-v-209aaeaf>企业合同管理系统</p></div>', 2)
            ])], 2),
            createBaseVNode("button", {
              class: "collapse-btn",
              onClick: toggleSidebar,
              title: sidebarCollapsed.value ? "展开" : "收起"
            }, [
              (openBlock(), createElementBlock("svg", _hoisted_3, [
                sidebarCollapsed.value ? (openBlock(), createElementBlock("polyline", _hoisted_4)) : (openBlock(), createElementBlock("polyline", _hoisted_5))
              ]))
            ], 8, _hoisted_2)
          ]),
          createVNode(SidebarMenu, {
            collapsed: sidebarCollapsed.value,
            onMenuClick: closeMobileMenu
          }, null, 8, ["collapsed"])
        ], 2),
        createBaseVNode("main", _hoisted_6, [
          createBaseVNode("header", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("button", {
                class: "mobile-menu-btn",
                onClick: toggleMobileMenu
              }, [..._cache[1] || (_cache[1] = [
                createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("line", {
                    x1: "3",
                    y1: "6",
                    x2: "21",
                    y2: "6"
                  }),
                  createBaseVNode("line", {
                    x1: "3",
                    y1: "12",
                    x2: "21",
                    y2: "12"
                  }),
                  createBaseVNode("line", {
                    x1: "3",
                    y1: "18",
                    x2: "21",
                    y2: "18"
                  })
                ], -1)
              ])]),
              createBaseVNode("h2", _hoisted_9, toDisplayString(pageTitle.value), 1),
              _cache[4] || (_cache[4] = createBaseVNode("span", { class: "header-divider" }, null, -1)),
              createBaseVNode("nav", _hoisted_10, [
                _cache[2] || (_cache[2] = createBaseVNode("a", {
                  class: "breadcrumb-link",
                  href: "#"
                }, "首页", -1)),
                _cache[3] || (_cache[3] = createBaseVNode("span", { class: "breadcrumb-sep" }, "/", -1)),
                createBaseVNode("span", _hoisted_11, toDisplayString(pageTitle.value), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_12, [
              _cache[11] || (_cache[11] = createBaseVNode("button", { class: "header-btn" }, [
                createBaseVNode("svg", {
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
                ])
              ], -1)),
              createVNode(_component_el_popover, {
                placement: "bottom",
                width: 320,
                trigger: "click"
              }, {
                reference: withCtx(() => [
                  createBaseVNode("button", _hoisted_13, [
                    _cache[5] || (_cache[5] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
                      createBaseVNode("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
                    ], -1)),
                    unreadCount.value > 0 ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(unreadCount.value > 9 ? "9+" : unreadCount.value), 1)) : createCommentVNode("", true)
                  ])
                ]),
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_15, [
                    createBaseVNode("div", _hoisted_16, [
                      _cache[6] || (_cache[6] = createBaseVNode("span", { class: "notification-title" }, "消息通知", -1)),
                      unreadCount.value > 0 ? (openBlock(), createElementBlock("span", {
                        key: 0,
                        class: "notification-mark-read",
                        onClick: markAllRead
                      }, "全部已读")) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_17, [
                      notifications.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_18, " 暂无新消息 ")) : createCommentVNode("", true),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(notifications.value, (item) => {
                        return openBlock(), createElementBlock("div", {
                          key: item.id,
                          class: normalizeClass(["notification-item", { unread: !item.read }]),
                          onClick: ($event) => handleNotificationClick(item)
                        }, [
                          createBaseVNode("div", _hoisted_20, toDisplayString(item.title), 1),
                          createBaseVNode("div", _hoisted_21, toDisplayString(item.content), 1),
                          createBaseVNode("div", _hoisted_22, toDisplayString(item.time), 1)
                        ], 10, _hoisted_19);
                      }), 128))
                    ]),
                    createBaseVNode("div", _hoisted_23, [
                      createVNode(_component_router_link, { to: "/messages" }, {
                        default: withCtx(() => [..._cache[7] || (_cache[7] = [
                          createTextVNode("查看全部消息", -1)
                        ])]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                _: 1
              }),
              _cache[12] || (_cache[12] = createStaticVNode('<button class="header-btn" data-v-209aaeaf><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-209aaeaf><rect x="3" y="3" width="7" height="7" data-v-209aaeaf></rect><rect x="14" y="3" width="7" height="7" data-v-209aaeaf></rect><rect x="14" y="14" width="7" height="7" data-v-209aaeaf></rect><rect x="3" y="14" width="7" height="7" data-v-209aaeaf></rect></svg></button>', 1)),
              createVNode(_component_el_dropdown, {
                onCommand: handleThemeChange,
                trigger: "click"
              }, {
                dropdown: withCtx(() => [
                  createVNode(_component_el_dropdown_menu, null, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(themeStore).themes, (theme, name) => {
                        return openBlock(), createBlock(_component_el_dropdown_item, {
                          key: name,
                          command: name,
                          class: normalizeClass({ "active-theme": unref(themeStore).currentThemeName === name })
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("span", {
                              class: "theme-dot",
                              style: normalizeStyle({ background: theme.primary })
                            }, null, 4),
                            createBaseVNode("span", null, toDisplayString(theme.name), 1)
                          ]),
                          _: 2
                        }, 1032, ["command", "class"]);
                      }), 128))
                    ]),
                    _: 1
                  })
                ]),
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_24, [
                    _cache[8] || (_cache[8] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      width: "18",
                      height: "18"
                    }, [
                      createBaseVNode("circle", {
                        cx: "12",
                        cy: "12",
                        r: "5"
                      }),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "1",
                        x2: "12",
                        y2: "3"
                      }),
                      createBaseVNode("line", {
                        x1: "12",
                        y1: "21",
                        x2: "12",
                        y2: "23"
                      }),
                      createBaseVNode("line", {
                        x1: "4.22",
                        y1: "4.22",
                        x2: "5.64",
                        y2: "5.64"
                      }),
                      createBaseVNode("line", {
                        x1: "18.36",
                        y1: "18.36",
                        x2: "19.78",
                        y2: "19.78"
                      }),
                      createBaseVNode("line", {
                        x1: "1",
                        y1: "12",
                        x2: "3",
                        y2: "12"
                      }),
                      createBaseVNode("line", {
                        x1: "21",
                        y1: "12",
                        x2: "23",
                        y2: "12"
                      }),
                      createBaseVNode("line", {
                        x1: "4.22",
                        y1: "19.78",
                        x2: "5.64",
                        y2: "18.36"
                      }),
                      createBaseVNode("line", {
                        x1: "18.36",
                        y1: "5.64",
                        x2: "19.78",
                        y2: "4.22"
                      })
                    ], -1)),
                    createBaseVNode("span", _hoisted_25, toDisplayString(unref(themeStore).currentThemeName), 1)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_dropdown, {
                trigger: "click",
                onCommand: handleCommand
              }, {
                dropdown: withCtx(() => [
                  createVNode(_component_el_dropdown_menu, null, {
                    default: withCtx(() => [
                      createVNode(_component_el_dropdown_item, { command: "profile" }, {
                        default: withCtx(() => [..._cache[9] || (_cache[9] = [
                          createTextVNode("个人中心", -1)
                        ])]),
                        _: 1
                      }),
                      createVNode(_component_el_dropdown_item, {
                        divided: "",
                        command: "logout"
                      }, {
                        default: withCtx(() => [..._cache[10] || (_cache[10] = [
                          createTextVNode("退出登录", -1)
                        ])]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_26, [
                    createBaseVNode("div", {
                      class: normalizeClass(["user-avatar-top", { "has-avatar": userInfo.value.avatar }])
                    }, [
                      userInfo.value.avatar ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        src: userInfo.value.avatar,
                        alt: "avatar"
                      }, null, 8, _hoisted_27)) : (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(userInitial.value), 1))
                    ], 2),
                    createBaseVNode("span", _hoisted_29, toDisplayString(userInfo.value.realName || userInfo.value.username || "管理员"), 1),
                    createVNode(_component_el_icon, { class: "user-dropdown-arrow" }, {
                      default: withCtx(() => [
                        createVNode(unref(arrow_down_default))
                      ]),
                      _: 1
                    })
                  ])
                ]),
                _: 1
              })
            ])
          ]),
          createBaseVNode("div", _hoisted_30, [
            createVNode(_component_router_view, null, {
              default: withCtx(({ Component }) => [
                createVNode(Transition, {
                  name: "fade",
                  mode: "out-in"
                }, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(Component)))
                  ]),
                  _: 2
                }, 1024)
              ]),
              _: 1
            })
          ])
        ])
      ], 2);
    };
  }
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-209aaeaf"]]);
export {
  index as default
};
