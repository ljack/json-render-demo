"use client";

import { defineRegistry } from "@json-render/react";
import { shadcnComponents } from "@json-render/shadcn";
import { catalog } from "./catalog";
import { actionHandlers } from "./actions";

export const { registry } = defineRegistry(catalog, {
  components:
    shadcnComponents as unknown as Parameters<
      typeof defineRegistry<typeof catalog>
    >[1]["components"],
  actions: actionHandlers,
});
