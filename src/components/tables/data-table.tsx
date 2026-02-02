"use client"

import { AllCommunityModule, ModuleRegistry } from "ag-grid-community"
import { AgGridReact, AgGridReactProps } from "ag-grid-react"
ModuleRegistry.registerModules([AllCommunityModule])

import { themeQuartz } from "ag-grid-community"

// const myTheme = themeQuartz.withParams({
//   accentColor: "#CACACA",
//   browserColorScheme: "light",
//   headerFontFamily: {
//     googleFont: "Inter",
//   },
//   headerFontSize: 14,
// })

const myTheme = themeQuartz.withParams({
  browserColorScheme: "light",
  fontSize: 14,
  accentColor: "#CACACA",
  headerBackgroundColor: "#F5F5F5",
  borderColor: "#63636326",
  headerFontSize: 14,
  headerRowBorder: false,
  headerVerticalPaddingScale: 0.9,
  iconSize: 16,
  spacing: 6,
  wrapperBorder: false,
})

// const myTheme = themeQuartz.withParams({
//   browserColorScheme: "light",
//   fontSize: 14,
//   accentColor: "#CACACA",
//   headerBackgroundColor: "#F5F5F5",
//   borderColor: "#63636326",
//   headerFontSize: 14,
//   headerRowBorder: false,
//   headerVerticalPaddingScale: 0.9,
//   iconSize: 16,
//   spacing: 6,
//   wrapperBorderRadius: 0,
//   wrapperBorder: false,
// })

interface TableProps<T> extends AgGridReactProps<T> {
  className?: string
}

export function DataTable<T>({
  rowData,
  columnDefs,
  ...gridProps
}: TableProps<T>) {
  const defaultColDef = {
    flex: 1,
    minWidth: 120,
    filter: true,
    sortable: true,
  }

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <AgGridReact
        theme={myTheme}
        rowData={rowData}
        columnDefs={columnDefs}
        columnMenu="new"
        pagination={true}
        paginationPageSize={50}
        defaultColDef={defaultColDef}
        paginationPageSizeSelector={[10, 25, 50, 100]}
        overlayNoRowsTemplate="<span>No data available</span>"
        {...gridProps}
      />
    </div>
  )
}
