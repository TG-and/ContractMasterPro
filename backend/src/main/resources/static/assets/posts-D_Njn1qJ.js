import { f as ElMessage, aq as ElMessageBox } from "./element-plus-GodikQFf.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import { m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, M as createVNode, O as withCtx, Y as createTextVNode, Z as toDisplayString, r as ref } from "./vue-vendor-QebvTgFF.js";
const _hoisted_1 = { class: "posts-container" };
const _hoisted_2 = { class: "page-header" };
const _sfc_main = {
  __name: "posts",
  setup(__props) {
    const postsList = ref([]);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const total = ref(0);
    async function loadPosts() {
    }
    function handleAdd() {
      ElMessage.info("新增岗位功能开发中");
    }
    function handleEdit(row) {
      ElMessage.info("编辑岗位功能开发中");
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm("确认删除该岗位吗？", "提示", { type: "warning" });
        ElMessage.success("删除成功");
        loadPosts();
      } catch {
      }
    }
    onMounted(() => {
      loadPosts();
    });
    return (_ctx, _cache) => {
      const _component_el_button = resolveComponent("el-button");
      const _component_el_table_column = resolveComponent("el-table-column");
      const _component_el_tag = resolveComponent("el-tag");
      const _component_el_table = resolveComponent("el-table");
      const _component_el_pagination = resolveComponent("el-pagination");
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          _cache[3] || (_cache[3] = createBaseVNode("h2", { class: "page-title" }, "岗位管理", -1)),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: handleAdd
          }, {
            default: withCtx(() => [..._cache[2] || (_cache[2] = [
              createTextVNode("新增岗位", -1)
            ])]),
            _: 1
          })
        ]),
        createVNode(_component_el_table, {
          data: postsList.value,
          stripe: "",
          style: { "width": "100%" }
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "id",
              label: "ID",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              prop: "name",
              label: "岗位名称"
            }),
            createVNode(_component_el_table_column, {
              prop: "code",
              label: "岗位编码"
            }),
            createVNode(_component_el_table_column, {
              prop: "sort",
              label: "排序",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "status",
              label: "状态",
              width: "100"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  type: row.status === 1 ? "success" : "danger"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? "启用" : "禁用"), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "remark",
              label: "备注"
            }),
            createVNode(_component_el_table_column, {
              label: "操作",
              width: "180"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: ($event) => handleEdit(row)
                }, {
                  default: withCtx(() => [..._cache[4] || (_cache[4] = [
                    createTextVNode("编辑", -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "danger",
                  onClick: ($event) => handleDelete(row)
                }, {
                  default: withCtx(() => [..._cache[5] || (_cache[5] = [
                    createTextVNode("删除", -1)
                  ])]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createVNode(_component_el_pagination, {
          "current-page": currentPage.value,
          "onUpdate:currentPage": _cache[0] || (_cache[0] = ($event) => currentPage.value = $event),
          "page-size": pageSize.value,
          "onUpdate:pageSize": _cache[1] || (_cache[1] = ($event) => pageSize.value = $event),
          total: total.value,
          "page-sizes": [10, 20, 50, 100],
          layout: "total, sizes, prev, pager, next",
          onSizeChange: loadPosts,
          onCurrentChange: loadPosts
        }, null, 8, ["current-page", "page-size", "total"])
      ]);
    };
  }
};
const posts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-08ea4ddb"]]);
export {
  posts as default
};
