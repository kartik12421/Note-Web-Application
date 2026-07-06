import { StylesConfig } from "react-select"

type SelectOption = {
  label: string
  value: string
}

export const selectStyles: StylesConfig<SelectOption, true> = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    borderColor: state.isFocused ? "#ffffff" : "rgba(255, 255, 255, 0.16)",
    boxShadow: state.isFocused ? "0 0 0 1px #ffffff" : "none",
    minHeight: "48px",
    borderRadius: "18px",
    padding: "0.2rem 0.35rem",
    "&:hover": {
      borderColor: "#ffffff",
    },
  }),
  menu: base => ({
    ...base,
    backgroundColor: "#111111",
    border: "1px solid rgba(255, 255, 255, 0.14)",
    borderRadius: "18px",
    overflow: "hidden",
  }),
  menuList: base => ({
    ...base,
    padding: "0.4rem",
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? "rgba(255, 255, 255, 0.1)" : "#111111",
    color: "#f5f5f5",
    borderRadius: "12px",
    cursor: "pointer",
  }),
  multiValue: base => ({
    ...base,
    backgroundColor: "#ffffff",
    borderRadius: "999px",
    paddingInline: "0.2rem",
  }),
  multiValueLabel: base => ({
    ...base,
    color: "#050505",
    fontWeight: 700,
  }),
  multiValueRemove: base => ({
    ...base,
    color: "#050505",
    borderRadius: "999px",
    ":hover": {
      backgroundColor: "#d4d4d4",
      color: "#050505",
    },
  }),
  input: base => ({
    ...base,
    color: "#f5f5f5",
  }),
  placeholder: base => ({
    ...base,
    color: "rgba(255, 255, 255, 0.45)",
  }),
  singleValue: base => ({
    ...base,
    color: "#f5f5f5",
  }),
}
