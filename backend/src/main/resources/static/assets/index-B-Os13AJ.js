import { aX as useRoute, aV as useI18n, d as watch, ag as resolveComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, F as Fragment, ab as renderList, I as createBlock, W as resolveDynamicComponent, X as createCommentVNode, P as createBaseVNode, Z as toDisplayString, R as normalizeClass, c as computed, aU as useRouter, m as onMounted, a2 as onUnmounted, r as ref, Y as createTextVNode, aW as createStaticVNode, u as unref, Q as normalizeStyle, $ as Transition } from "./vue-vendor-BdjcYOWI.js";
import { u as useAuthStore, b as useThemeStore, a as useLocaleStore } from "./index-Bypkg7xv.js";
import { o as odometer_default, h as camera_default, i as headset_default, m as microphone_default, v as video_camera_default, p as picture_default, l as link_default, j as message_default, k as phone_default, n as location_default, s as star_filled_default, q as star_default, r as close_default, t as check_default, u as question_filled_default, w as info_filled_default, x as warning_default, y as view_default, z as upload_default, A as download_default, B as plus_default, C as delete_default, D as edit_default, F as search_default, G as bell_default, H as timer_default, I as calendar_default, J as monitor_default, K as coin_default, L as data_line_default, M as grid_default, N as house_default, O as files_default, P as menu_default, Q as key_default, R as user_filled_default, S as user_default, T as setting_default, U as trend_charts_default, V as magic_stick_default, W as circle_check_default, X as document_copy_default, Y as document_default, Z as operation_default, _ as data_analysis_default, $ as reading_default, a0 as tools_default, a1 as tickets_default, a2 as lock_default, a3 as office_building_default, a4 as clock_default, a5 as aim_default, a6 as data_board_default, a7 as paperclip_default, a8 as circle_check_filled_default, a9 as success_filled_default, aa as refresh_default, ab as video_play_default, ac as circle_close_default, ad as switch_default, ae as avatar_default, af as folder_opened_default, ag as histogram_default, ah as chat_dot_round_default, ai as cpu_default, aj as list_default, ak as folder_default, al as connection_default, am as copy_document_default, an as arrow_down_default, E as ElMessage } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _imports_0 = "/logo.png";
const MENU_I18N = {
  "/dashboard": "menu.dashboard",
  "/contracts": "menu.contracts",
  "/contracts/create": "menu.contractCreate",
  "/contracts/:id": "menu.contractDetail",
  "/contracts/:id/edit": "menu.contractEdit",
  "/templates": "menu.templates",
  "/templates/create": "menu.templateCreate",
  "/templates/:id": "menu.templateDetail",
  "/templates/:id/edit": "menu.templateEdit",
  "/approval": "menu.approval",
  "/approval/todo": "menu.approvalTodo",
  "/approval/done": "menu.approvalDone",
  "/approval/tasks": "menu.approvalTasks",
  "/ai": "menu.ai",
  "/ai/review": "menu.aiReview",
  "/ai/history": "menu.aiHistory",
  "/reports": "menu.reports",
  "/reports/designer": "menu.reportDesigner",
  "/workflow": "menu.workflow",
  "/workflow/manage": "menu.workflowManage",
  "/workflow/designer": "menu.workflowDesigner",
  "/workflow/business-flow": "menu.workflowBusinessFlow",
  "/workflow/permissions": "menu.workflowPermissions",
  "/system": "menu.system",
  "/system/users": "menu.users",
  "/system/roles": "menu.roles",
  "/system/departments": "menu.departments",
  "/system/menus": "menu.menus",
  "/system/permissions": "menu.permissions",
  "/system/posts": "menu.posts",
  "/system/logs": "menu.logs",
  "/system/config": "menu.config",
  "/platform": "menu.platform",
  "/platform/dict": "menu.dict",
  "/platform/settings": "menu.settingsCenter",
  "/platform/approval-matrix": "menu.approvalMatrix",
  "/platform/process-mapping": "menu.processMapping",
  "/platform/clauses": "menu.clauses",
  "/platform/form-designer": "menu.formDesigner",
  "/platform/list-configurator": "menu.listConfigurator",
  "/profile": "menu.profile",
  "/messages": "menu.messages"
};
function getMenuI18nKey(menu) {
  if (!menu || !menu.path) return null;
  return MENU_I18N[menu.path] || null;
}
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
    const { t, te } = useI18n();
    const menuTitle = (menu) => {
      const key = getMenuI18nKey(menu);
      if (key && te(key)) return t(key);
      return (menu == null ? void 0 : menu.name) || "";
    };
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
                        createBaseVNode("span", _hoisted_1$1, toDisplayString(menuTitle(menu)), 1)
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
                                createBaseVNode("span", _hoisted_2$1, toDisplayString(menuTitle(child)), 1)
                              ]),
                              default: withCtx(() => [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(child.children, (grandchild) => {
                                  return openBlock(), createBlock(_component_el_menu_item, {
                                    key: grandchild.path,
                                    index: grandchild.path
                                  }, {
                                    title: withCtx(() => [
                                      createBaseVNode("span", _hoisted_3$1, toDisplayString(menuTitle(grandchild)), 1)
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
                                createBaseVNode("span", _hoisted_4$1, toDisplayString(menuTitle(child)), 1)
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
                        createBaseVNode("span", _hoisted_5$1, toDisplayString(menuTitle(menu)), 1)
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
const SidebarMenu = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-bc00118c"]]);
const _hoisted_1 = { class: "sidebar-header" };
const _hoisted_2 = { class: "logo-text" };
const _hoisted_3 = { class: "logo-title" };
const _hoisted_4 = { class: "logo-subtitle" };
const _hoisted_5 = ["title"];
const _hoisted_6 = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "2"
};
const _hoisted_7 = {
  key: 0,
  points: "9,18 15,12 9,6"
};
const _hoisted_8 = {
  key: 1,
  points: "15,18 9,12 15,6"
};
const _hoisted_9 = { class: "main-content" };
const _hoisted_10 = { class: "main-header sticky-header" };
const _hoisted_11 = { class: "header-left" };
const _hoisted_12 = { class: "page-title" };
const _hoisted_13 = { class: "breadcrumb" };
const _hoisted_14 = {
  class: "breadcrumb-link",
  href: "#"
};
const _hoisted_15 = { class: "breadcrumb-current" };
const _hoisted_16 = { class: "header-right" };
const _hoisted_17 = { class: "header-btn relative" };
const _hoisted_18 = {
  key: 0,
  class: "notification-dot"
};
const _hoisted_19 = { class: "notification-panel" };
const _hoisted_20 = { class: "notification-header" };
const _hoisted_21 = { class: "notification-title" };
const _hoisted_22 = { class: "notification-list" };
const _hoisted_23 = {
  key: 0,
  class: "notification-empty"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "notification-item-title" };
const _hoisted_26 = { class: "notification-item-content" };
const _hoisted_27 = { class: "notification-item-time" };
const _hoisted_28 = { class: "notification-footer" };
const _hoisted_29 = {
  class: "lang-switcher",
  "data-testid": "language-switcher"
};
const _hoisted_30 = { class: "lang-name" };
const _hoisted_31 = ["data-testid"];
const _hoisted_32 = { class: "lang-flag" };
const _hoisted_33 = { class: "theme-switcher" };
const _hoisted_34 = { class: "theme-name" };
const _hoisted_35 = { class: "header-user" };
const _hoisted_36 = ["src"];
const _hoisted_37 = { key: 1 };
const _hoisted_38 = { class: "user-name-top" };
const _hoisted_39 = { class: "page-content" };
const _sfc_main = {
  __name: "index",
  setup(__props) {
    const { t } = useI18n();
    const route = useRoute();
    const router = useRouter();
    const authStore = useAuthStore();
    const themeStore = useThemeStore();
    const localeStore = useLocaleStore();
    const currentLocaleLabel = computed(() => {
      const item = localeStore.availableLocales.find((l) => l.value === localeStore.locale);
      return item ? item.label : localeStore.locale;
    });
    function handleLocaleChange(localeValue) {
      if (localeValue === localeStore.locale) return;
      localeStore.setLocale(localeValue);
      const item = localeStore.availableLocales.find((l) => l.value === localeValue);
      ElMessage.success(t("nav.languageChanged", { name: item ? item.label : localeValue }));
    }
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
      { id: 1, title: t("nav.notificationApprovalTitle"), content: t("nav.notificationApprovalContent"), time: t("nav.minutesAgo", { count: 10 }), read: false, link: "/approval/todo" },
      { id: 2, title: t("nav.notificationExpiryTitle"), content: t("nav.notificationExpiryContent"), time: t("nav.hoursAgo", { count: 1 }), read: false, link: "/contracts?status=expiring" },
      { id: 3, title: t("nav.notificationSystemTitle"), content: t("nav.notificationSystemContent"), time: t("nav.yesterday"), read: true, link: "/system" }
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
      ElMessage.success(t("nav.themeSwitched", { name: themeName }));
    }
    return (_ctx, _cache) => {
      const _component_router_link = resolveComponent("router-link");
      const _component_el_popover = resolveComponent("el-popover");
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_dropdown_item = resolveComponent("el-dropdown-item");
      const _component_el_dropdown_menu = resolveComponent("el-dropdown-menu");
      const _component_el_dropdown = resolveComponent("el-dropdown");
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
            }, [
              _cache[0] || (_cache[0] = createBaseVNode("div", { class: "logo-icon" }, [
                createBaseVNode("img", {
                  src: _imports_0,
                  alt: "logo"
                })
              ], -1)),
              createBaseVNode("div", _hoisted_2, [
                createBaseVNode("h1", _hoisted_3, toDisplayString(_ctx.$t("nav.appName")), 1),
                createBaseVNode("p", _hoisted_4, toDisplayString(_ctx.$t("auth.brandName")), 1)
              ])
            ], 2),
            createBaseVNode("button", {
              class: "collapse-btn",
              onClick: toggleSidebar,
              title: sidebarCollapsed.value ? _ctx.$t("common.expand") : _ctx.$t("common.collapse")
            }, [
              (openBlock(), createElementBlock("svg", _hoisted_6, [
                sidebarCollapsed.value ? (openBlock(), createElementBlock("polyline", _hoisted_7)) : (openBlock(), createElementBlock("polyline", _hoisted_8))
              ]))
            ], 8, _hoisted_5)
          ]),
          createVNode(SidebarMenu, {
            collapsed: sidebarCollapsed.value,
            onMenuClick: closeMobileMenu
          }, null, 8, ["collapsed"])
        ], 2),
        createBaseVNode("main", _hoisted_9, [
          createBaseVNode("header", _hoisted_10, [
            createBaseVNode("div", _hoisted_11, [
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
              createBaseVNode("h2", _hoisted_12, toDisplayString(pageTitle.value), 1),
              _cache[3] || (_cache[3] = createBaseVNode("span", { class: "header-divider" }, null, -1)),
              createBaseVNode("nav", _hoisted_13, [
                createBaseVNode("a", _hoisted_14, toDisplayString(_ctx.$t("nav.home")), 1),
                _cache[2] || (_cache[2] = createBaseVNode("span", { class: "breadcrumb-sep" }, "/", -1)),
                createBaseVNode("span", _hoisted_15, toDisplayString(pageTitle.value), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_16, [
              _cache[7] || (_cache[7] = createBaseVNode("button", { class: "header-btn" }, [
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
                  createBaseVNode("button", _hoisted_17, [
                    _cache[4] || (_cache[4] = createBaseVNode("svg", {
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2"
                    }, [
                      createBaseVNode("path", { d: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" }),
                      createBaseVNode("path", { d: "M13.73 21a2 2 0 0 1-3.46 0" })
                    ], -1)),
                    unreadCount.value > 0 ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(unreadCount.value > 9 ? "9+" : unreadCount.value), 1)) : createCommentVNode("", true)
                  ])
                ]),
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_19, [
                    createBaseVNode("div", _hoisted_20, [
                      createBaseVNode("span", _hoisted_21, toDisplayString(_ctx.$t("nav.notificationsTitle")), 1),
                      unreadCount.value > 0 ? (openBlock(), createElementBlock("span", {
                        key: 0,
                        class: "notification-mark-read",
                        onClick: markAllRead
                      }, toDisplayString(_ctx.$t("nav.markAllRead")), 1)) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_22, [
                      notifications.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_23, toDisplayString(_ctx.$t("nav.noNewMessages")), 1)) : createCommentVNode("", true),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(notifications.value, (item) => {
                        return openBlock(), createElementBlock("div", {
                          key: item.id,
                          class: normalizeClass(["notification-item", { unread: !item.read }]),
                          onClick: ($event) => handleNotificationClick(item)
                        }, [
                          createBaseVNode("div", _hoisted_25, toDisplayString(item.title), 1),
                          createBaseVNode("div", _hoisted_26, toDisplayString(item.content), 1),
                          createBaseVNode("div", _hoisted_27, toDisplayString(item.time), 1)
                        ], 10, _hoisted_24);
                      }), 128))
                    ]),
                    createBaseVNode("div", _hoisted_28, [
                      createVNode(_component_router_link, { to: "/messages" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("nav.viewAllMessages")), 1)
                        ]),
                        _: 1
                      })
                    ])
                  ])
                ]),
                _: 1
              }),
              _cache[8] || (_cache[8] = createStaticVNode('<button class="header-btn" data-v-ea71ad03><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-ea71ad03><rect x="3" y="3" width="7" height="7" data-v-ea71ad03></rect><rect x="14" y="3" width="7" height="7" data-v-ea71ad03></rect><rect x="14" y="14" width="7" height="7" data-v-ea71ad03></rect><rect x="3" y="14" width="7" height="7" data-v-ea71ad03></rect></svg></button>', 1)),
              createVNode(_component_el_dropdown, {
                onCommand: handleLocaleChange,
                trigger: "click"
              }, {
                dropdown: withCtx(() => [
                  createVNode(_component_el_dropdown_menu, null, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(unref(localeStore).availableLocales, (item) => {
                        return openBlock(), createBlock(_component_el_dropdown_item, {
                          key: item.value,
                          command: item.value,
                          class: normalizeClass({ "active-lang": unref(localeStore).locale === item.value })
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("span", {
                              class: "lang-option",
                              "data-testid": "language-option-" + item.value
                            }, [
                              createBaseVNode("span", _hoisted_32, toDisplayString(item.shortLabel), 1),
                              createBaseVNode("span", null, toDisplayString(item.label), 1),
                              unref(localeStore).locale === item.value ? (openBlock(), createBlock(_component_el_icon, {
                                key: 0,
                                class: "lang-check"
                              }, {
                                default: withCtx(() => [
                                  createVNode(unref(check_default))
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ], 8, _hoisted_31)
                          ]),
                          _: 2
                        }, 1032, ["command", "class"]);
                      }), 128))
                    ]),
                    _: 1
                  })
                ]),
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_29, [
                    _cache[5] || (_cache[5] = createBaseVNode("svg", {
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
                        r: "10"
                      }),
                      createBaseVNode("line", {
                        x1: "2",
                        y1: "12",
                        x2: "22",
                        y2: "12"
                      }),
                      createBaseVNode("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" })
                    ], -1)),
                    createBaseVNode("span", _hoisted_30, toDisplayString(currentLocaleLabel.value), 1)
                  ])
                ]),
                _: 1
              }),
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
                  createBaseVNode("div", _hoisted_33, [
                    _cache[6] || (_cache[6] = createBaseVNode("svg", {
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
                    createBaseVNode("span", _hoisted_34, toDisplayString(unref(themeStore).currentThemeName), 1)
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
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("nav.profile")), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_dropdown_item, {
                        divided: "",
                        command: "logout"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(_ctx.$t("nav.logout")), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                default: withCtx(() => [
                  createBaseVNode("div", _hoisted_35, [
                    createBaseVNode("div", {
                      class: normalizeClass(["user-avatar-top", { "has-avatar": userInfo.value.avatar }])
                    }, [
                      userInfo.value.avatar ? (openBlock(), createElementBlock("img", {
                        key: 0,
                        src: userInfo.value.avatar,
                        alt: "avatar"
                      }, null, 8, _hoisted_36)) : (openBlock(), createElementBlock("span", _hoisted_37, toDisplayString(userInitial.value), 1))
                    ], 2),
                    createBaseVNode("span", _hoisted_38, toDisplayString(userInfo.value.realName || userInfo.value.username || _ctx.$t("nav.administrator")), 1),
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
          createBaseVNode("div", _hoisted_39, [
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
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ea71ad03"]]);
export {
  index as default
};
