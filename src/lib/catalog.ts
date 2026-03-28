import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/react/schema";
import { shadcnComponentDefinitions } from "@json-render/shadcn/catalog";

export const catalog = defineCatalog(schema, {
  components: shadcnComponentDefinitions,
  actions: {
    submit_form: {
      description: "Submit the form data",
    },
    export_data: {
      description: "Export data as CSV or PDF",
    },
    navigate: {
      description: "Navigate to a different page or section",
    },
    show_details: {
      description: "Show detailed information for an item",
    },
  },
});
