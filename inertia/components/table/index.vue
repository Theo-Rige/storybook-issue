<script lang="ts" setup generic="TData">
import {
  FlexRender,
  getCoreRowModel,
  useVueTable,
  type ColumnDef,
  type TableOptions,
} from '@tanstack/vue-table'

interface Props<TData> {
  data: TData[]
  columns: ColumnDef<TData, any>[]
  options?: Partial<TableOptions<TData>>
}

const props = defineProps<Props<TData>>()

const table = useVueTable({
  get data() {
    return props.data
  },
  columns: props.columns,
  getCoreRowModel: getCoreRowModel(),
  ...props.options,
})
</script>

<template>
  <div class="table-container">
    <table class="table">
      <thead>
        <tr v-for="headerGroup in table.getHeaderGroups()" :key="headerGroup.id">
          <th
            v-for="header in headerGroup.headers"
            :key="header.id"
            :colSpan="header.colSpan"
            :style="{ width: header.getSize() + 'px' }"
          >
            <FlexRender
              v-if="!header.isPlaceholder"
              :render="header.column.columnDef.header"
              :props="header.getContext()"
            />
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in table.getRowModel().rows" :key="row.id">
          <td v-for="cell in row.getVisibleCells()" :key="cell.id">
            <FlexRender :render="cell.column.columnDef.cell" :props="cell.getContext()" />
          </td>
        </tr>
      </tbody>
      <tfoot
        v-if="
          table
            .getFooterGroups()
            .some((group) => group.headers.some((header) => !header.isPlaceholder))
        "
      >
        <tr v-for="footerGroup in table.getFooterGroups()" :key="footerGroup.id">
          <th v-for="header in footerGroup.headers" :key="header.id" :colSpan="header.colSpan">
            <FlexRender
              v-if="!header.isPlaceholder"
              :render="header.column.columnDef.footer"
              :props="header.getContext()"
            />
          </th>
        </tr>
      </tfoot>
    </table>
  </div>
</template>

<style lang="scss" scoped>
.table-container {
  overflow-x: auto;
  border: 1px solid var(--border-secondary);
  border-radius: var(--radius);
}

.table {
  width: 100%;
  border-collapse: collapse;
  background: var(--background-primary);
  tr {
    th {
      padding: 12px 16px;
      text-align: left;
      font-weight: 700;
      font-size: 0.875rem;
      color: var(--text-secondary);
      background: var(--background-secondary);
      border-bottom: 1px solid var(--border-secondary);
    }

    td {
      padding: 16px;
      border-bottom: 1px solid var(--border-secondary);
    }

    &:last-child td {
      border-bottom: none;
    }
  }
}
</style>
