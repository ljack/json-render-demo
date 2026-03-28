"use client";

import { defineRegistry } from "@json-render/react";
import { shadcnComponents } from "@json-render/shadcn";
import { catalog } from "./catalog";

const allComponents = Object.fromEntries(
  Object.entries(shadcnComponents).map(([name, component]) => [
    name,
    component as (props: never) => React.JSX.Element,
  ])
) as Parameters<typeof defineRegistry<typeof catalog>>[1]["components"];

export const { registry } = defineRegistry(catalog, {
  components: allComponents!,
  actions: {
    submit_form: async (params) => {
      console.log("Form submitted:", params);
      alert("Form submitted! Check console for data.");
    },
    export_data: async (params) => {
      console.log("Export requested:", params);
      alert("Export requested! Check console for data.");
    },
    navigate: async (params) => {
      console.log("Navigate:", params);
    },
    show_details: async (params) => {
      console.log("Show details:", params);
      alert(`Details: ${JSON.stringify(params, null, 2)}`);
    },
  },
});
