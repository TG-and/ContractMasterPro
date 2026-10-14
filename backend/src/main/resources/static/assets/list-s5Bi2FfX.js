import { aU as useRouter, aV as useI18n, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, P as createBaseVNode, u as unref, I as createBlock, F as Fragment, ab as renderList, R as normalizeClass, W as resolveDynamicComponent, Z as toDisplayString, Y as createTextVNode, X as createCommentVNode, a9 as withModifiers, r as ref } from "./vue-vendor-BdjcYOWI.js";
import { e as axios, u as useAuthStore } from "./index-B2dJdZDe.js";
import { ap as bell_filled_default, t as check_default, C as delete_default, x as warning_default, ac as circle_close_default, W as circle_check_default, Y as document_default, E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const request = axios.create({
  baseURL: "/api",
  timeout: 1e4
});
request.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);
const getMessages = (params) => request.get("/messages", { params });
const markAsRead = (id) => request.put(`/messages/${id}/read`);
const markAllAsRead = (userId) => request.put("/messages/read-all", null, { params: { userId } });
const deleteMessage = (id) => request.delete(`/messages/${id}`);
const getMessageStats = (userId) => request.get("/messages/stats", { params: { userId } });
const _hoisted_1 = { class: "message-container" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "title" };
const _hoisted_4 = { class: "header-actions" };
const _hoisted_5 = { class: "stats" };
const _hoisted_6 = { class: "message-list" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "message-icon" };
const _hoisted_9 = { class: "message-content" };
const _hoisted_10 = { class: "message-title" };
const _hoisted_11 = { class: "title-text" };
const _hoisted_12 = { class: "message-body" };
const _hoisted_13 = { class: "message-time" };
const _hoisted_14 = { class: "message-actions" };
const _hoisted_15 = { class: "message-list" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "message-icon" };
const _hoisted_18 = { class: "message-content" };
const _hoisted_19 = { class: "message-title" };
const _hoisted_20 = { class: "title-text" };
const _hoisted_21 = { class: "message-body" };
const _hoisted_22 = { class: "message-time" };
const _hoisted_23 = { class: "message-actions" };
const _hoisted_24 = { class: "message-list" };
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "message-icon" };
const _hoisted_27 = { class: "message-content" };
const _hoisted_28 = { class: "message-title" };
const _hoisted_29 = { class: "title-text" };
const _hoisted_30 = { class: "message-body" };
const _hoisted_31 = { class: "message-time" };
const _hoisted_32 = { class: "message-actions" };
const _hoisted_33 = {
  key: 0,
  class: "pagination"
};
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const router = useRouter();
    const authStore = useAuthStore();
    const { t, locale } = useI18n();
    const messages = ref([]);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalCount = ref(0);
    const activeTab = ref("all");
    const unreadCount = ref(0);
    const readCount = ref(0);
    const getMessageIcon = (type) => {
      const iconMap = {
        "approval_pending": document_default,
        "approval_passed": circle_check_default,
        "approval_rejected": circle_close_default,
        "contract_status": warning_default,
        "system": bell_filled_default
      };
      return iconMap[type] || warning_default;
    };
    const formatTime = (time) => {
      if (!time) return "";
      const date = new Date(time);
      const now = /* @__PURE__ */ new Date();
      const diff = now - date;
      const days = Math.floor(diff / (1e3 * 60 * 60 * 24));
      if (days === 0) {
        return t("message.time.today", { time: date.toLocaleTimeString(locale.value, { hour: "2-digit", minute: "2-digit" }) });
      } else if (days === 1) {
        return t("message.time.yesterday", { time: date.toLocaleTimeString(locale.value, { hour: "2-digit", minute: "2-digit" }) });
      } else if (days < 7) {
        return t("message.time.daysAgo", { days });
      } else {
        return date.toLocaleDateString(locale.value);
      }
    };
    const loadMessages = async () => {
      try {
        const userId = authStore.userInfo.id;
        const params = {
          userId,
          page: currentPage.value - 1,
          size: pageSize.value
        };
        let result;
        if (activeTab.value === "unread") {
          params.isRead = false;
          result = await getMessages(params);
        } else if (activeTab.value === "read") {
          params.isRead = true;
          result = await getMessages(params);
        } else {
          result = await getMessages(params);
        }
        messages.value = result.content || [];
        totalCount.value = result.totalElements || 0;
      } catch (error) {
        console.error("加载消息失败:", error);
      }
    };
    const loadMessageStats = async () => {
      try {
        const userId = authStore.userInfo.id;
        const result = await getMessageStats(userId);
        totalCount.value = result.total || 0;
        unreadCount.value = result.unread || 0;
        readCount.value = result.read || 0;
      } catch (error) {
        console.error("加载消息统计失败:", error);
        unreadCount.value = 0;
        readCount.value = 0;
        totalCount.value = 0;
      }
    };
    const handleMarkAsRead = async (id) => {
      try {
        await markAsRead(id);
        ElMessage.success(t("message.messages.markReadSuccess"));
        loadMessages();
        loadMessageStats();
      } catch (error) {
        ElMessage.error(t("message.messages.markReadFailed"));
      }
    };
    const handleMarkAllAsRead = async () => {
      try {
        await ElMessageBox.confirm(t("message.confirm.markAllRead"), t("common.tip"), {
          confirmButtonText: t("common.ok"),
          cancelButtonText: t("common.cancel"),
          type: "warning"
        });
        const userId = authStore.userInfo.id;
        await markAllAsRead(userId);
        ElMessage.success(t("message.messages.markAllReadSuccess"));
        loadMessages();
        loadMessageStats();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(t("common.operationFailed"));
        }
      }
    };
    const handleDelete = async (id) => {
      try {
        await ElMessageBox.confirm(t("message.confirm.delete"), t("common.tip"), {
          confirmButtonText: t("common.ok"),
          cancelButtonText: t("common.cancel"),
          type: "warning"
        });
        await deleteMessage(id);
        ElMessage.success(t("common.deleteSuccess"));
        loadMessages();
        loadMessageStats();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(t("common.deleteFailed"));
        }
      }
    };
    const handleDeleteRead = async () => {
      try {
        await ElMessageBox.confirm(t("message.confirm.deleteRead"), t("common.tip"), {
          confirmButtonText: t("common.ok"),
          cancelButtonText: t("common.cancel"),
          type: "warning"
        });
        const readMsgs = messages.value.filter((m) => m.isRead);
        for (const msg of readMsgs) {
          await deleteMessage(msg.id);
        }
        ElMessage.success(t("common.deleteSuccess"));
        loadMessages();
        loadMessageStats();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error(t("common.deleteFailed"));
        }
      }
    };
    const handleClickMessage = (msg) => {
      if (!msg.isRead) {
        handleMarkAsRead(msg.id);
      }
      if (msg.relatedType === "contract" && msg.relatedId) {
        router.push(`/contracts/${msg.relatedId}`);
      }
    };
    const handleTabChange = (tabName) => {
      activeTab.value = tabName;
      currentPage.value = 1;
      loadMessages();
    };
    const handleSizeChange = (size) => {
      pageSize.value = size;
      loadMessages();
    };
    const handlePageChange = (page) => {
      currentPage.value = page;
      loadMessages();
    };
    onMounted(() => {
      loadMessages();
      loadMessageStats();
    });
    return (_ctx, _cache) => {
      const _component_el_icon = resolveComponent("el-icon");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_statistic = resolveComponent("el-statistic");
      const _component_el_empty = resolveComponent("el-empty");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_tab_pane = resolveComponent("el-tab-pane");
      const _component_el_tabs = resolveComponent("el-tabs");
      const _component_el_pagination = resolveComponent("el-pagination");
      const _component_el_card = resolveComponent("el-card");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createVNode(_component_el_card, { class: "message-card" }, {
          header: withCtx(() => [
            createBaseVNode("div", _hoisted_2, [
              createBaseVNode("span", _hoisted_3, toDisplayString(_ctx.$t("message.title")), 1),
              createBaseVNode("div", _hoisted_4, [
                createVNode(_component_el_button, {
                  type: "primary",
                  text: "",
                  onClick: handleMarkAllAsRead,
                  disabled: unreadCount.value === 0
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(check_default))
                      ]),
                      _: 1
                    }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("message.markAllRead")), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_el_button, {
                  type: "danger",
                  text: "",
                  onClick: handleDeleteRead,
                  disabled: readCount.value === 0
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(delete_default))
                      ]),
                      _: 1
                    }),
                    createTextVNode(" " + toDisplayString(_ctx.$t("message.deleteRead")), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ])
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_5, [
              createVNode(_component_el_statistic, {
                title: _ctx.$t("message.stats.unread"),
                value: unreadCount.value
              }, {
                suffix: withCtx(() => [
                  createVNode(_component_el_icon, { class: "unread-icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(bell_filled_default))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["title", "value"]),
              createVNode(_component_el_statistic, {
                title: _ctx.$t("message.stats.read"),
                value: readCount.value
              }, null, 8, ["title", "value"]),
              createVNode(_component_el_statistic, {
                title: _ctx.$t("message.stats.total"),
                value: totalCount.value
              }, null, 8, ["title", "value"])
            ]),
            createVNode(_component_el_tabs, {
              modelValue: activeTab.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
              class: "message-tabs",
              onTabChange: handleTabChange
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("message.tabs.all"),
                  name: "all"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_6, [
                      messages.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                        key: 0,
                        description: _ctx.$t("message.empty.all")
                      }, null, 8, ["description"])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(messages.value, (msg) => {
                        return openBlock(), createElementBlock("div", {
                          key: msg.id,
                          class: normalizeClass(["message-item", { unread: !msg.isRead }]),
                          onClick: ($event) => handleClickMessage(msg)
                        }, [
                          createBaseVNode("div", _hoisted_8, [
                            createVNode(_component_el_icon, { size: 24 }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(getMessageIcon(msg.type))))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          createBaseVNode("div", _hoisted_9, [
                            createBaseVNode("div", _hoisted_10, [
                              createBaseVNode("span", _hoisted_11, toDisplayString(msg.title), 1),
                              !msg.isRead ? (openBlock(), createBlock(_component_el_tag, {
                                key: 0,
                                type: "danger",
                                size: "small"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("message.unreadTag")), 1)
                                ]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ]),
                            createBaseVNode("div", _hoisted_12, toDisplayString(msg.content), 1),
                            createBaseVNode("div", _hoisted_13, toDisplayString(formatTime(msg.createdAt)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_14, [
                            !msg.isRead ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              type: "primary",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleMarkAsRead(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("message.markRead")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])) : createCommentVNode("", true),
                            createVNode(_component_el_button, {
                              type: "danger",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleDelete(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.delete")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 10, _hoisted_7);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("message.tabs.unread"),
                  name: "unread"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_15, [
                      messages.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                        key: 0,
                        description: _ctx.$t("message.empty.unread")
                      }, null, 8, ["description"])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(messages.value, (msg) => {
                        return openBlock(), createElementBlock("div", {
                          key: msg.id,
                          class: "message-item unread",
                          onClick: ($event) => handleClickMessage(msg)
                        }, [
                          createBaseVNode("div", _hoisted_17, [
                            createVNode(_component_el_icon, { size: 24 }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(getMessageIcon(msg.type))))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          createBaseVNode("div", _hoisted_18, [
                            createBaseVNode("div", _hoisted_19, [
                              createBaseVNode("span", _hoisted_20, toDisplayString(msg.title), 1),
                              createVNode(_component_el_tag, {
                                type: "danger",
                                size: "small"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(_ctx.$t("message.unreadTag")), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            createBaseVNode("div", _hoisted_21, toDisplayString(msg.content), 1),
                            createBaseVNode("div", _hoisted_22, toDisplayString(formatTime(msg.createdAt)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_23, [
                            createVNode(_component_el_button, {
                              type: "primary",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleMarkAsRead(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("message.markRead")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              type: "danger",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleDelete(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.delete")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 8, _hoisted_16);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_tab_pane, {
                  label: _ctx.$t("message.tabs.read"),
                  name: "read"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_24, [
                      messages.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                        key: 0,
                        description: _ctx.$t("message.empty.read")
                      }, null, 8, ["description"])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(messages.value, (msg) => {
                        return openBlock(), createElementBlock("div", {
                          key: msg.id,
                          class: "message-item",
                          onClick: ($event) => handleClickMessage(msg)
                        }, [
                          createBaseVNode("div", _hoisted_26, [
                            createVNode(_component_el_icon, { size: 24 }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(getMessageIcon(msg.type))))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          createBaseVNode("div", _hoisted_27, [
                            createBaseVNode("div", _hoisted_28, [
                              createBaseVNode("span", _hoisted_29, toDisplayString(msg.title), 1)
                            ]),
                            createBaseVNode("div", _hoisted_30, toDisplayString(msg.content), 1),
                            createBaseVNode("div", _hoisted_31, toDisplayString(formatTime(msg.createdAt)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_32, [
                            createVNode(_component_el_button, {
                              type: "danger",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleDelete(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(_ctx.$t("common.delete")), 1)
                              ]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 8, _hoisted_25);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }, 8, ["label"])
              ]),
              _: 1
            }, 8, ["modelValue"]),
            totalCount.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_33, [
              createVNode(_component_el_pagination, {
                "current-page": currentPage.value,
                "onUpdate:currentPage": _cache[1] || (_cache[1] = ($event) => currentPage.value = $event),
                "page-size": pageSize.value,
                "onUpdate:pageSize": _cache[2] || (_cache[2] = ($event) => pageSize.value = $event),
                total: totalCount.value,
                "page-sizes": [10, 20, 50],
                layout: "total, sizes, prev, pager, next, jumper",
                onSizeChange: handleSizeChange,
                onCurrentChange: handlePageChange
              }, null, 8, ["current-page", "page-size", "total"])
            ])) : createCommentVNode("", true)
          ]),
          _: 1
        })
      ]);
    };
  }
};
const list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-8a559cef"]]);
export {
  list as default
};
