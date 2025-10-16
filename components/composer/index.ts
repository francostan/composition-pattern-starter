export { useComposer } from "./composer-context";
export {
  ComposerAttachButton,
  ComposerAttachments,
  ComposerFooter,
  ComposerSendButton,
} from "./composer-footer";
export { ComposerFrame } from "./composer-frame";
export { ComposerHeader } from "./composer-header";
export { ComposerInput } from "./composer-input";
export { ComposerProvider } from "./composer-provider";

import {
  ComposerAttachButton,
  ComposerAttachments,
  ComposerFooter,
  ComposerSendButton,
} from "./composer-footer";
import { ComposerFrame } from "./composer-frame";
import { ComposerHeader } from "./composer-header";
import { ComposerInput } from "./composer-input";
import { ComposerProvider } from "./composer-provider";

export const Composer = {
  Provider: ComposerProvider,
  Frame: ComposerFrame,
  Header: ComposerHeader,
  Input: ComposerInput,
  Footer: ComposerFooter,
  AttachButton: ComposerAttachButton,
  Attachments: ComposerAttachments,
  SendButton: ComposerSendButton,
};
