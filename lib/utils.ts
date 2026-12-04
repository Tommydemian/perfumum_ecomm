import { createCn } from "cn/config";

/**
 * Class merger aware of the brand tokens declared in app/globals.css.
 * Without this, `text-micro` and `text-ink` are treated as the same group
 * (both read as colors) and the later one silently wins.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display",
            "h1",
            "h2",
            "h2-sm",
            "h3",
            "h4",
            "body-lg",
            "body",
            "body-sm",
            "ui",
            "meta",
            "micro",
            "tag",
          ],
        },
      ],
      tracking: [{ tracking: ["label", "label-sm", "label-xs", "wide"] }],
      shadow: [{ shadow: ["float"] }],
      rounded: [{ rounded: ["pill"] }],
    },
  },
});
