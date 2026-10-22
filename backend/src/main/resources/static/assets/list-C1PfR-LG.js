import { aU as useRouter, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, M as createVNode, O as withCtx, P as createBaseVNode, u as unref, I as createBlock, F as Fragment, ab as renderList, R as normalizeClass, W as resolveDynamicComponent, Z as toDisplayString, Y as createTextVNode, X as createCommentVNode, a9 as withModifiers, r as ref } from "./vue-vendor-QebvTgFF.js";
import { d as axios, u as useAuthStore } from "./index-Cf__Nic5.js";
import { ap as bell_filled_default, t as check_default, C as delete_default, x as warning_default, ac as circle_close_default, W as circle_check_default, Y as document_default, f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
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
const _hoisted_3 = { class: "header-actions" };
const _hoisted_4 = { class: "stats" };
const _hoisted_5 = { class: "message-list" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = { class: "message-icon" };
const _hoisted_8 = { class: "message-content" };
const _hoisted_9 = { class: "message-title" };
const _hoisted_10 = { class: "title-text" };
const _hoisted_11 = { class: "message-body" };
const _hoisted_12 = { class: "message-time" };
const _hoisted_13 = { class: "message-actions" };
const _hoisted_14 = { class: "message-list" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "message-icon" };
const _hoisted_17 = { class: "message-content" };
const _hoisted_18 = { class: "message-title" };
const _hoisted_19 = { class: "title-text" };
const _hoisted_20 = { class: "message-body" };
const _hoisted_21 = { class: "message-time" };
const _hoisted_22 = { class: "message-actions" };
const _hoisted_23 = { class: "message-list" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "message-icon" };
const _hoisted_26 = { class: "message-content" };
const _hoisted_27 = { class: "message-title" };
const _hoisted_28 = { class: "title-text" };
const _hoisted_29 = { class: "message-body" };
const _hoisted_30 = { class: "message-time" };
const _hoisted_31 = { class: "message-actions" };
const _hoisted_32 = {
  key: 0,
  class: "pagination"
};
const _sfc_main = {
  __name: "list",
  setup(__props) {
    const router = useRouter();
    const authStore = useAuthStore();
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
        return "今天 " + date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
      } else if (days === 1) {
        return "昨天 " + date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
      } else if (days < 7) {
        return days + "天前";
      } else {
        return date.toLocaleDateString("zh-CN");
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
        ElMessage.success("标记已读成功");
        loadMessages();
        loadMessageStats();
      } catch (error) {
        ElMessage.error("标记已读失败");
      }
    };
    const handleMarkAllAsRead = async () => {
      try {
        await ElMessageBox.confirm("确定要将所有消息标记为已读吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        const userId = authStore.userInfo.id;
        await markAllAsRead(userId);
        ElMessage.success("全部标记已读成功");
        loadMessages();
        loadMessageStats();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("操作失败");
        }
      }
    };
    const handleDelete = async (id) => {
      try {
        await ElMessageBox.confirm("确定要删除这条消息吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        await deleteMessage(id);
        ElMessage.success("删除成功");
        loadMessages();
        loadMessageStats();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("删除失败");
        }
      }
    };
    const handleDeleteRead = async () => {
      try {
        await ElMessageBox.confirm("确定要删除所有已读消息吗？", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        });
        const readMsgs = messages.value.filter((m) => m.isRead);
        for (const msg of readMsgs) {
          await deleteMessage(msg.id);
        }
        ElMessage.success("删除成功");
        loadMessages();
        loadMessageStats();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.error("删除失败");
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
              _cache[5] || (_cache[5] = createBaseVNode("span", { class: "title" }, "消息通知", -1)),
              createBaseVNode("div", _hoisted_3, [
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
                    _cache[3] || (_cache[3] = createTextVNode(" 全部已读 ", -1))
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
                    _cache[4] || (_cache[4] = createTextVNode(" 删除已读 ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ])
          ]),
          default: withCtx(() => [
            createBaseVNode("div", _hoisted_4, [
              createVNode(_component_el_statistic, {
                title: "未读消息",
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
              }, 8, ["value"]),
              createVNode(_component_el_statistic, {
                title: "已读消息",
                value: readCount.value
              }, null, 8, ["value"]),
              createVNode(_component_el_statistic, {
                title: "总消息数",
                value: totalCount.value
              }, null, 8, ["value"])
            ]),
            createVNode(_component_el_tabs, {
              modelValue: activeTab.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => activeTab.value = $event),
              class: "message-tabs",
              onTabChange: handleTabChange
            }, {
              default: withCtx(() => [
                createVNode(_component_el_tab_pane, {
                  label: "全部消息",
                  name: "all"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_5, [
                      messages.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                        key: 0,
                        description: "暂无消息"
                      })) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(messages.value, (msg) => {
                        return openBlock(), createElementBlock("div", {
                          key: msg.id,
                          class: normalizeClass(["message-item", { unread: !msg.isRead }]),
                          onClick: ($event) => handleClickMessage(msg)
                        }, [
                          createBaseVNode("div", _hoisted_7, [
                            createVNode(_component_el_icon, { size: 24 }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(getMessageIcon(msg.type))))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          createBaseVNode("div", _hoisted_8, [
                            createBaseVNode("div", _hoisted_9, [
                              createBaseVNode("span", _hoisted_10, toDisplayString(msg.title), 1),
                              !msg.isRead ? (openBlock(), createBlock(_component_el_tag, {
                                key: 0,
                                type: "danger",
                                size: "small"
                              }, {
                                default: withCtx(() => [..._cache[6] || (_cache[6] = [
                                  createTextVNode("未读", -1)
                                ])]),
                                _: 1
                              })) : createCommentVNode("", true)
                            ]),
                            createBaseVNode("div", _hoisted_11, toDisplayString(msg.content), 1),
                            createBaseVNode("div", _hoisted_12, toDisplayString(formatTime(msg.createdAt)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_13, [
                            !msg.isRead ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              type: "primary",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleMarkAsRead(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [..._cache[7] || (_cache[7] = [
                                createTextVNode(" 标记已读 ", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"])) : createCommentVNode("", true),
                            createVNode(_component_el_button, {
                              type: "danger",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleDelete(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [..._cache[8] || (_cache[8] = [
                                createTextVNode(" 删除 ", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 10, _hoisted_6);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "未读消息",
                  name: "unread"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_14, [
                      messages.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                        key: 0,
                        description: "暂无未读消息"
                      })) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(messages.value, (msg) => {
                        return openBlock(), createElementBlock("div", {
                          key: msg.id,
                          class: "message-item unread",
                          onClick: ($event) => handleClickMessage(msg)
                        }, [
                          createBaseVNode("div", _hoisted_16, [
                            createVNode(_component_el_icon, { size: 24 }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(getMessageIcon(msg.type))))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          createBaseVNode("div", _hoisted_17, [
                            createBaseVNode("div", _hoisted_18, [
                              createBaseVNode("span", _hoisted_19, toDisplayString(msg.title), 1),
                              createVNode(_component_el_tag, {
                                type: "danger",
                                size: "small"
                              }, {
                                default: withCtx(() => [..._cache[9] || (_cache[9] = [
                                  createTextVNode("未读", -1)
                                ])]),
                                _: 1
                              })
                            ]),
                            createBaseVNode("div", _hoisted_20, toDisplayString(msg.content), 1),
                            createBaseVNode("div", _hoisted_21, toDisplayString(formatTime(msg.createdAt)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_22, [
                            createVNode(_component_el_button, {
                              type: "primary",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleMarkAsRead(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [..._cache[10] || (_cache[10] = [
                                createTextVNode(" 标记已读 ", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"]),
                            createVNode(_component_el_button, {
                              type: "danger",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleDelete(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [..._cache[11] || (_cache[11] = [
                                createTextVNode(" 删除 ", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 8, _hoisted_15);
                      }), 128))
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_tab_pane, {
                  label: "已读消息",
                  name: "read"
                }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_23, [
                      messages.value.length === 0 ? (openBlock(), createBlock(_component_el_empty, {
                        key: 0,
                        description: "暂无已读消息"
                      })) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList(messages.value, (msg) => {
                        return openBlock(), createElementBlock("div", {
                          key: msg.id,
                          class: "message-item",
                          onClick: ($event) => handleClickMessage(msg)
                        }, [
                          createBaseVNode("div", _hoisted_25, [
                            createVNode(_component_el_icon, { size: 24 }, {
                              default: withCtx(() => [
                                (openBlock(), createBlock(resolveDynamicComponent(getMessageIcon(msg.type))))
                              ]),
                              _: 2
                            }, 1024)
                          ]),
                          createBaseVNode("div", _hoisted_26, [
                            createBaseVNode("div", _hoisted_27, [
                              createBaseVNode("span", _hoisted_28, toDisplayString(msg.title), 1)
                            ]),
                            createBaseVNode("div", _hoisted_29, toDisplayString(msg.content), 1),
                            createBaseVNode("div", _hoisted_30, toDisplayString(formatTime(msg.createdAt)), 1)
                          ]),
                          createBaseVNode("div", _hoisted_31, [
                            createVNode(_component_el_button, {
                              type: "danger",
                              size: "small",
                              text: "",
                              onClick: withModifiers(($event) => handleDelete(msg.id), ["stop"])
                            }, {
                              default: withCtx(() => [..._cache[12] || (_cache[12] = [
                                createTextVNode(" 删除 ", -1)
                              ])]),
                              _: 1
                            }, 8, ["onClick"])
                          ])
                        ], 8, _hoisted_24);
                      }), 128))
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["modelValue"]),
            totalCount.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_32, [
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
const list = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-cae9cf42"]]);
export {
  list as default
};
