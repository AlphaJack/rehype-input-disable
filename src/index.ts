import type { Root } from "hast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

export interface Options {
  /**
   * The type of input to modify, or any type if not specified.
   */
  inputType?: string;
  /**
   * Whether to disable or enable the input.
   */
  disabled?: boolean;
}

/**
 * rehype plugin to disable or enable specific input elements.
 */
export const setInputStatus: Plugin<[Options?], Root> = function (options = {}) {
  const { inputType = "", disabled = true } = options;

  return function transformer(tree) {
    visit(tree, "element", (node) => {
      // Check if the node is an input element and matches the given inputType (or any type if not specified)
      if (node.tagName === "input" && (inputType === "" || node.properties.type === inputType)) {
        if (disabled) {
          node.properties.disabled = true;
        } else {
          delete node.properties.disabled;
        }
      }
    });
  };
};

export default setInputStatus;
