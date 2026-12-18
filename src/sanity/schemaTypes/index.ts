import { author } from "./author";
import { blockContent, callout, codeBlock, table, toolCard } from "./blockContent";
import { category } from "./category";
import { post } from "./post";
import { seo } from "./seo";

export const schemaTypes = [post, author, category, blockContent, callout, table, codeBlock, toolCard, seo];
