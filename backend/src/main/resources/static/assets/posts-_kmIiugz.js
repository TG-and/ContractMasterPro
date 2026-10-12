import { aV as useI18n, m as onMounted, ag as resolveComponent, H as openBlock, L as createElementBlock, P as createBaseVNode, Z as toDisplayString, M as createVNode, O as withCtx, Y as createTextVNode, r as ref } from "./vue-vendor-BdjcYOWI.js";
import { E as ElMessage, aq as ElMessageBox } from "./element-plus-Umc74ZnZ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _hoisted_1 = { class: "posts-container" };
const _hoisted_2 = { class: "page-header" };
const _hoisted_3 = { class: "page-title" };
const _sfc_main = {
  __name: "posts",
  setup(__props) {
    const { t } = useI18n();
    const postsList = ref([]);
    const currentPage = ref(1);
    const pageSize = ref(10);
    const total = ref(0);
    async function loadPosts() {
    }
    function handleAdd() {
      ElMessage.info(t("system.posts.addDev"));
    }
    function handleEdit(row) {
      ElMessage.info(t("system.posts.editDev"));
    }
    async function handleDelete(row) {
      try {
        await ElMessageBox.confirm(t("system.posts.deleteConfirm"), t("common.tip"), { type: "warning" });
        ElMessage.success(t("common.deleteSuccess"));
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
          createBaseVNode("h2", _hoisted_3, toDisplayString(_ctx.$t("system.posts.title")), 1),
          createVNode(_component_el_button, {
            type: "primary",
            onClick: handleAdd
          }, {
            default: withCtx(() => [
              createTextVNode(toDisplayString(_ctx.$t("system.posts.add")), 1)
            ]),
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
              label: _ctx.$t("system.posts.name")
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "code",
              label: _ctx.$t("system.posts.code")
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "sort",
              label: _ctx.$t("common.sort"),
              width: "100"
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "status",
              label: _ctx.$t("common.status"),
              width: "100"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_tag, {
                  type: row.status === 1 ? "success" : "danger"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(row.status === 1 ? _ctx.$t("common.enabled") : _ctx.$t("common.disabled")), 1)
                  ]),
                  _: 2
                }, 1032, ["type"])
              ]),
              _: 1
            }, 8, ["label"]),
            createVNode(_component_el_table_column, {
              prop: "remark",
              label: _ctx.$t("common.remark")
            }, null, 8, ["label"]),
            createVNode(_component_el_table_column, {
              label: _ctx.$t("common.actions"),
              width: "180"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: ($event) => handleEdit(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("common.edit")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"]),
                createVNode(_component_el_button, {
                  link: "",
                  type: "danger",
                  onClick: ($event) => handleDelete(row)
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(_ctx.$t("common.delete")), 1)
                  ]),
                  _: 1
                }, 8, ["onClick"])
              ]),
              _: 1
            }, 8, ["label"])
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
const posts = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-84e4e5bd"]]);
export {
  posts as default
};
