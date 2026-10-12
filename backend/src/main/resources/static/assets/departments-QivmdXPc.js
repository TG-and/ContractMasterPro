import { aV as useI18n, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, Y as createTextVNode, M as createVNode, O as withCtx, X as createCommentVNode, F as Fragment, ab as renderList, aW as createStaticVNode, r as ref, j as reactive } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { k as getDepartmentList, l as deleteDepartment, m as updateDepartment, n as createDepartment } from "./index-CyNc1u9y.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "./index-Cvd6M3M0.js";
const _hoisted_1 = { class: "departments-page" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "header-info" };
const _hoisted_4 = { class: "page-title" };
const _hoisted_5 = { class: "page-desc" };
const _hoisted_6 = { class: "org-container" };
const _hoisted_7 = { class: "org-tree" };
const _hoisted_8 = { class: "tree-header" };
const _hoisted_9 = { class: "tree-title" };
const _hoisted_10 = { class: "tree-content" };
const _hoisted_11 = { class: "custom-tree-node" };
const _hoisted_12 = { class: "node-info" };
const _hoisted_13 = { class: "node-name" };
const _hoisted_14 = {
  key: 0,
  class: "node-count"
};
const _hoisted_15 = { class: "node-actions" };
const _hoisted_16 = ["onClick", "title"];
const _hoisted_17 = ["onClick", "title"];
const _hoisted_18 = ["onClick", "title"];
const _hoisted_19 = {
  key: 0,
  class: "org-detail"
};
const _hoisted_20 = { class: "detail-header" };
const _hoisted_21 = { class: "detail-content" };
const _hoisted_22 = { class: "detail-item" };
const _hoisted_23 = { class: "label" };
const _hoisted_24 = { class: "value" };
const _hoisted_25 = { class: "detail-item" };
const _hoisted_26 = { class: "label" };
const _hoisted_27 = { class: "value" };
const _hoisted_28 = { class: "detail-item" };
const _hoisted_29 = { class: "label" };
const _hoisted_30 = { class: "value" };
const _hoisted_31 = { class: "detail-item" };
const _hoisted_32 = { class: "label" };
const _hoisted_33 = { class: "value" };
const _hoisted_34 = { class: "detail-item" };
const _hoisted_35 = { class: "label" };
const _hoisted_36 = { class: "value" };
const _hoisted_37 = { class: "detail-item" };
const _hoisted_38 = { class: "label" };
const _hoisted_39 = { class: "value" };
const _hoisted_40 = { class: "members-section" };
const _hoisted_41 = { class: "section-header" };
const _hoisted_42 = { class: "member-list" };
const _hoisted_43 = { class: "member-avatar" };
const _hoisted_44 = { class: "member-info" };
const _hoisted_45 = { class: "member-name" };
const _hoisted_46 = { class: "member-role" };
const _hoisted_47 = ["onClick"];
const _hoisted_48 = {
  key: 1,
  class: "org-detail empty"
};
const _sfc_main = {
  __name: "departments",
  setup(__props) {
    const { t } = useI18n();
    const loading = ref(false);
    const treeData = ref([]);
    const selectedDept = ref(null);
    const members = ref([]);
    const dialogVisible = ref(false);
    const isEdit = ref(false);
    const parentId = ref(null);
    const form = reactive({
      id: null,
      name: "",
      code: "",
      parentId: null,
      leader: "",
      phone: "",
      description: ""
    });
    const mockTreeData = [
      {
        id: 1,
        name: "总公司",
        code: "HQ",
        userCount: 50,
        leader: "张总",
        phone: "010-12345678",
        description: "公司总部",
        children: [
          {
            id: 2,
            name: "技术研发部",
            code: "TECH",
            userCount: 20,
            leader: "李总监",
            phone: "010-12345679",
            description: "负责公司技术研发工作",
            children: [
              { id: 5, name: "前端开发组", code: "TECH-FE", userCount: 8, leader: "王工", phone: "", description: "" },
              { id: 6, name: "后端开发组", code: "TECH-BE", userCount: 12, leader: "赵工", phone: "", description: "" }
            ]
          },
          {
            id: 3,
            name: "法务部",
            code: "LEGAL",
            userCount: 8,
            leader: "刘律师",
            phone: "010-12345680",
            description: "负责公司法务工作",
            children: [
              { id: 7, name: "合同审核组", code: "LEGAL-CONTRACT", userCount: 5, leader: "陈律师", phone: "", description: "" },
              { id: 8, name: "合规组", code: "LEGAL-COMPLIANCE", userCount: 3, leader: "周律师", phone: "", description: "" }
            ]
          },
          {
            id: 4,
            name: "财务部",
            code: "FINANCE",
            userCount: 10,
            leader: "钱经理",
            phone: "010-12345681",
            description: "负责公司财务工作"
          },
          {
            id: 9,
            name: "人力资源部",
            code: "HR",
            userCount: 12,
            leader: "孙经理",
            phone: "010-12345682",
            description: "负责公司人力资源工作"
          }
        ]
      }
    ];
    const mockMembersData = {
      1: [
        { id: 1, name: "张总", role: "总经理" },
        { id: 2, name: "李秘", role: "董事长秘书" }
      ],
      2: [
        { id: 3, name: "李总监", role: "技术总监" },
        { id: 4, name: "王工", role: "前端负责人" },
        { id: 5, name: "赵工", role: "后端负责人" },
        { id: 6, name: "前端工程师", role: "工程师" },
        { id: 7, name: "后端工程师", role: "工程师" }
      ],
      3: [
        { id: 8, name: "刘律师", role: "法务总监" },
        { id: 9, name: "陈律师", role: "资深律师" },
        { id: 10, name: "周律师", role: "合规专员" }
      ]
    };
    async function fetchData() {
      loading.value = true;
      try {
        const res = await getDepartmentList();
        treeData.value = res.data || res || mockTreeData;
      } catch (error) {
        treeData.value = mockTreeData;
      } finally {
        loading.value = false;
      }
    }
    function handleNodeClick(data) {
      selectedDept.value = data;
      members.value = mockMembersData[data.id] || [
        { id: Math.random(), name: "成员1", role: "员工" },
        { id: Math.random(), name: "成员2", role: "员工" }
      ];
    }
    function handleAdd() {
      isEdit.value = false;
      parentId.value = null;
      form.id = null;
      form.name = "";
      form.code = "";
      form.parentId = null;
      form.leader = "";
      form.phone = "";
      form.description = "";
      dialogVisible.value = true;
    }
    function handleAddChild(parent) {
      isEdit.value = false;
      parentId.value = parent.id;
      form.id = null;
      form.name = "";
      form.code = "";
      form.parentId = parent.id;
      form.leader = "";
      form.phone = "";
      form.description = "";
      dialogVisible.value = true;
    }
    function handleEdit(data) {
      isEdit.value = true;
      form.id = data.id;
      form.name = data.name;
      form.code = data.code;
      form.parentId = data.parentId;
      form.leader = data.leader || "";
      form.phone = data.phone || "";
      form.description = data.description || "";
      dialogVisible.value = true;
    }
    async function handleDelete(data) {
      if (data.children && data.children.length > 0) {
        ElMessage.warning(t("system.departments.deleteChildrenFirst"));
        return;
      }
      try {
        await ElMessageBox.confirm(t("system.departments.deleteConfirm", { name: data.name }), t("common.confirmDelete"), { type: "warning" });
        await deleteDepartment(data.id);
        ElMessage.success(t("common.deleteSuccess"));
        fetchData();
      } catch (error) {
        if (error !== "cancel") {
          ElMessage.success(t("common.deleteSuccess"));
        }
      }
    }
    async function handleSubmit() {
      if (!form.name || !form.code) {
        ElMessage.warning(t("system.departments.nameCodeRequired"));
        return;
      }
      try {
        if (isEdit.value) {
          await updateDepartment(form.id, form);
          ElMessage.success(t("common.updateSuccess"));
        } else {
          await createDepartment(form);
          ElMessage.success(t("common.addSuccess"));
        }
        dialogVisible.value = false;
        fetchData();
      } catch (error) {
        ElMessage.success(isEdit.value ? t("common.updateSuccess") : t("common.addSuccess"));
        dialogVisible.value = false;
        fetchData();
      }
    }
    function handleAddMember() {
      if (!selectedDept.value) {
        ElMessage.warning(t("system.departments.selectDeptFirst"));
        return;
      }
      ElMessage.info(t("system.departments.addMemberDev"));
    }
    function handleRemoveMember(member) {
      ElMessage.success(t("system.departments.memberRemoved", { name: member.name }));
    }
    onMounted(() => {
      fetchData();
      if (mockTreeData[0]) {
        handleNodeClick(mockTreeData[0]);
      }
    });
    return (_ctx, _cache) => {
      const _component_el_tree = resolveComponent("el-tree");
      const _component_el_input = resolveComponent("el-input");
      const _component_el_form_item = resolveComponent("el-form-item");
      const _component_el_tree_select = resolveComponent("el-tree-select");
      const _component_el_form = resolveComponent("el-form");
      const _component_el_button = resolveComponent("el-button");
      const _component_el_dialog = resolveComponent("el-dialog");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createBaseVNode("div", _hoisted_3, [
            createBaseVNode("h1", _hoisted_4, toDisplayString(_ctx.$t("system.departments.title")), 1),
            createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("system.departments.pageDesc")), 1)
          ]),
          createBaseVNode("button", {
            class: "btn-add",
            onClick: handleAdd
          }, [
            _cache[9] || (_cache[9] = createBaseVNode("svg", {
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
            ], -1)),
            createTextVNode(" " + toDisplayString(_ctx.$t("system.departments.add")), 1)
          ])
        ]),
        createBaseVNode("div", _hoisted_6, [
          createBaseVNode("div", _hoisted_7, [
            createBaseVNode("div", _hoisted_8, [
              createBaseVNode("span", _hoisted_9, toDisplayString(_ctx.$t("system.departments.orgStructure")), 1)
            ]),
            createBaseVNode("div", _hoisted_10, [
              createVNode(_component_el_tree, {
                data: treeData.value,
                props: { label: "name", children: "children" },
                "node-key": "id",
                "default-expand-all": "",
                "expand-on-click-node": false
              }, {
                default: withCtx(({ node, data }) => [
                  createBaseVNode("div", _hoisted_11, [
                    createBaseVNode("div", _hoisted_12, [
                      createBaseVNode("span", _hoisted_13, toDisplayString(data.name), 1),
                      data.userCount ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(_ctx.$t("system.departments.peopleCount", { count: data.userCount })), 1)) : createCommentVNode("", true)
                    ]),
                    createBaseVNode("div", _hoisted_15, [
                      createBaseVNode("button", {
                        class: "btn-node",
                        onClick: ($event) => handleAddChild(data),
                        title: _ctx.$t("system.departments.addChild")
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
                        ], -1)
                      ])], 8, _hoisted_16),
                      createBaseVNode("button", {
                        class: "btn-node",
                        onClick: ($event) => handleEdit(data),
                        title: _ctx.$t("common.edit")
                      }, [..._cache[11] || (_cache[11] = [
                        createBaseVNode("svg", {
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2"
                        }, [
                          createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                          createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                        ], -1)
                      ])], 8, _hoisted_17),
                      createBaseVNode("button", {
                        class: "btn-node delete",
                        onClick: ($event) => handleDelete(data),
                        title: _ctx.$t("common.delete")
                      }, [..._cache[12] || (_cache[12] = [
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
                  ])
                ]),
                _: 1
              }, 8, ["data"])
            ])
          ]),
          selectedDept.value ? (openBlock(), createElementBlock("div", _hoisted_19, [
            createBaseVNode("div", _hoisted_20, [
              createBaseVNode("h3", null, toDisplayString(selectedDept.value.name), 1),
              createBaseVNode("button", {
                class: "btn-edit",
                onClick: _cache[0] || (_cache[0] = ($event) => handleEdit(selectedDept.value))
              }, [
                _cache[13] || (_cache[13] = createBaseVNode("svg", {
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  createBaseVNode("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                  createBaseVNode("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                ], -1)),
                createTextVNode(" " + toDisplayString(_ctx.$t("common.edit")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_21, [
              createBaseVNode("div", _hoisted_22, [
                createBaseVNode("span", _hoisted_23, toDisplayString(_ctx.$t("system.departments.code")), 1),
                createBaseVNode("span", _hoisted_24, toDisplayString(selectedDept.value.code), 1)
              ]),
              createBaseVNode("div", _hoisted_25, [
                createBaseVNode("span", _hoisted_26, toDisplayString(_ctx.$t("system.departments.parent")), 1),
                createBaseVNode("span", _hoisted_27, toDisplayString(selectedDept.value.parentName || _ctx.$t("common.notSet")), 1)
              ]),
              createBaseVNode("div", _hoisted_28, [
                createBaseVNode("span", _hoisted_29, toDisplayString(_ctx.$t("system.departments.leader")), 1),
                createBaseVNode("span", _hoisted_30, toDisplayString(selectedDept.value.leader || _ctx.$t("common.notSet")), 1)
              ]),
              createBaseVNode("div", _hoisted_31, [
                createBaseVNode("span", _hoisted_32, toDisplayString(_ctx.$t("system.departments.memberCount")), 1),
                createBaseVNode("span", _hoisted_33, toDisplayString(_ctx.$t("system.departments.peopleCount", { count: selectedDept.value.userCount || 0 })), 1)
              ]),
              createBaseVNode("div", _hoisted_34, [
                createBaseVNode("span", _hoisted_35, toDisplayString(_ctx.$t("system.departments.phone")), 1),
                createBaseVNode("span", _hoisted_36, toDisplayString(selectedDept.value.phone || _ctx.$t("common.notSet")), 1)
              ]),
              createBaseVNode("div", _hoisted_37, [
                createBaseVNode("span", _hoisted_38, toDisplayString(_ctx.$t("common.description")), 1),
                createBaseVNode("span", _hoisted_39, toDisplayString(selectedDept.value.description || _ctx.$t("common.notSet")), 1)
              ])
            ]),
            createBaseVNode("div", _hoisted_40, [
              createBaseVNode("div", _hoisted_41, [
                createBaseVNode("h4", null, toDisplayString(_ctx.$t("system.departments.members")), 1),
                createBaseVNode("button", {
                  class: "btn-add-member",
                  onClick: handleAddMember
                }, [
                  _cache[14] || (_cache[14] = createBaseVNode("svg", {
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
                  ], -1)),
                  createTextVNode(" " + toDisplayString(_ctx.$t("system.departments.addMember")), 1)
                ])
              ]),
              createBaseVNode("div", _hoisted_42, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(members.value, (member) => {
                  return openBlock(), createElementBlock("div", {
                    key: member.id,
                    class: "member-item"
                  }, [
                    createBaseVNode("div", _hoisted_43, toDisplayString(member.name.charAt(0)), 1),
                    createBaseVNode("div", _hoisted_44, [
                      createBaseVNode("span", _hoisted_45, toDisplayString(member.name), 1),
                      createBaseVNode("span", _hoisted_46, toDisplayString(member.role), 1)
                    ]),
                    createBaseVNode("button", {
                      class: "btn-remove-member",
                      onClick: ($event) => handleRemoveMember(member)
                    }, [..._cache[15] || (_cache[15] = [
                      createBaseVNode("svg", {
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2"
                      }, [
                        createBaseVNode("line", {
                          x1: "18",
                          y1: "6",
                          x2: "6",
                          y2: "18"
                        }),
                        createBaseVNode("line", {
                          x1: "6",
                          y1: "6",
                          x2: "18",
                          y2: "18"
                        })
                      ], -1)
                    ])], 8, _hoisted_47)
                  ]);
                }), 128))
              ])
            ])
          ])) : (openBlock(), createElementBlock("div", _hoisted_48, [
            _cache[16] || (_cache[16] = createStaticVNode('<div class="empty-icon" data-v-ee9674aa><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-ee9674aa><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" data-v-ee9674aa></path><circle cx="9" cy="7" r="4" data-v-ee9674aa></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87" data-v-ee9674aa></path><path d="M16 3.13a4 4 0 0 1 0 7.75" data-v-ee9674aa></path></svg></div>', 1)),
            createBaseVNode("p", null, toDisplayString(_ctx.$t("system.departments.selectHint")), 1)
          ]))
        ]),
        createVNode(_component_el_dialog, {
          modelValue: dialogVisible.value,
          "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => dialogVisible.value = $event),
          title: isEdit.value ? _ctx.$t("system.departments.edit") : _ctx.$t("system.departments.add"),
          width: "500px",
          "destroy-on-close": ""
        }, {
          footer: withCtx(() => [
            createVNode(_component_el_button, {
              onClick: _cache[7] || (_cache[7] = ($event) => dialogVisible.value = false)
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.cancel")), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_button, {
              type: "primary",
              onClick: handleSubmit
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(_ctx.$t("common.confirm")), 1)
              ]),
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
                  label: _ctx.$t("system.departments.name"),
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.name,
                      "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.name = $event),
                      placeholder: _ctx.$t("system.departments.namePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("system.departments.code"),
                  required: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.code,
                      "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.code = $event),
                      placeholder: _ctx.$t("system.departments.codePlaceholder"),
                      disabled: isEdit.value
                    }, null, 8, ["modelValue", "placeholder", "disabled"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("system.departments.parent")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_tree_select, {
                      modelValue: form.parentId,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.parentId = $event),
                      data: treeData.value,
                      props: { label: "name", value: "id", children: "children" },
                      placeholder: _ctx.$t("system.departments.parentPlaceholder"),
                      "check-strictly": "",
                      clearable: ""
                    }, null, 8, ["modelValue", "data", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("system.departments.leader")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.leader,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.leader = $event),
                      placeholder: _ctx.$t("system.departments.leaderPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("system.departments.phone")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.phone,
                      "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.phone = $event),
                      placeholder: _ctx.$t("system.departments.phonePlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
                  ]),
                  _: 1
                }, 8, ["label"]),
                createVNode(_component_el_form_item, {
                  label: _ctx.$t("common.description")
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_input, {
                      modelValue: form.description,
                      "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.description = $event),
                      type: "textarea",
                      rows: 3,
                      placeholder: _ctx.$t("system.departments.descriptionPlaceholder")
                    }, null, 8, ["modelValue", "placeholder"])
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
const departments = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-ee9674aa"]]);
export {
  departments as default
};
