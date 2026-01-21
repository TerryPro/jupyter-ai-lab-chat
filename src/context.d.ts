/// <reference types="react" />
export interface IChatProps {
  roomId?: string;
  currentUser?: string;
  model?: any;
  rmRegistry?: any;
  chatCommandRegistry?: any;
  attachmentOpenerRegistry?: any;
  inputToolbarRegistry?: any;
  messageFooterRegistry?: any;
  welcomeMessage?: string;
  area?: string;
}
export declare const ChatReactContext: React.Context<IChatProps | undefined>;
export declare function useChatContext(): IChatProps;
