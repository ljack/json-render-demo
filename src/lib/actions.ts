export const actionHandlers = {
  submit_form: async (params?: Record<string, unknown>) => {
    console.log("[json-render] Form submitted:", params);
  },
  export_data: async (params?: Record<string, unknown>) => {
    console.log("[json-render] Export requested:", params);
  },
  navigate: async (params?: Record<string, unknown>) => {
    console.log("[json-render] Navigate:", params);
  },
  show_details: async (params?: Record<string, unknown>) => {
    console.log("[json-render] Show details:", params);
  },
};
