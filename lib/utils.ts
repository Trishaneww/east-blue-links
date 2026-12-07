import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "headline", "title", "subtitle", "body", "label", "caption"] }],
    },
  },
});
